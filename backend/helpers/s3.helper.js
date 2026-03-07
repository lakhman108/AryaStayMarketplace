require("dotenv").config();
const {
  S3Client,
  PutObjectCommand,
  HeadObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
  CopyObjectCommand,
} = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const path = require("path");
const moment = require("moment");
const sharp = require("sharp");
const heicConvert = require("heic-convert");
const { smallUuid } = require("../utils/uuid");
const fileType = require("file-type");
const {
  s3ProtectedFolderTypes,
  aws_cloudflare_endpoint,
} = require("../utils/constants");

// S3 Client Configuration
const s3Config = {
  region: process.env.AWS_REGION,
};

if (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY) {
  s3Config.credentials = {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  };
}

const s3Client = new S3Client(s3Config);
const S3_BUCKET_NAME = process.env.S3_BUCKET_NAME;

/**
 * Sanitize file name
 */
function sanitizeFileName(fileName) {
  const extname = path.extname(fileName);
  const baseName = path.basename(fileName, extname);
  const sanitizedBaseName = baseName
    .toLowerCase()
    .replace(/[^a-z0-9_-]/gi, "_")
    .replace(/\.(?=[^.]*$)/g, "_");
  return sanitizedBaseName + extname;
}

/**
 * Upload file to S3 with optional compression
 * @param {Object} file - GraphQL Upload file object
 * @param {string} resourceType - Resource type (e.g., 'providers', 'tiffin-items')
 * @param {string} folder - Folder name (optional, defaults to 'default')
 * @param {string} fileName - Custom file name (optional)
 * @param {boolean} compress - Whether to compress the image
 * @param {Object} additionalUploadConfig - Additional configuration
 * @returns {Promise<Object>} - Upload result with status and image object
 */
const uploadFileToS3 = async (
  file,
  resourceType,
  folder = "default",
  fileName = "",
  compress = true,
  additionalUploadConfig = {}
) => {
  const resolvedFile = await file;
  let returnData = { status: false };

  try {
    let imageObj = {};
    let sanitizedFileName = fileName
      ? sanitizeFileName(fileName)
      : smallUuid() + "-" + sanitizeFileName(resolvedFile?.name || resolvedFile?.filename || "file");

    console.log(`📤 Uploading file: ${sanitizedFileName} to ${resourceType}/${folder}`);
    console.log(`📋 File object type:`, typeof resolvedFile);
    console.log(`📋 File object keys:`, Object.keys(resolvedFile || {}));
    console.log(`📋 Is File instance:`, resolvedFile instanceof File);
    console.log(`📋 Has arrayBuffer:`, typeof resolvedFile?.arrayBuffer);
    console.log(`📋 Has createReadStream:`, typeof resolvedFile?.createReadStream);

    // Delete existing file if fileName is provided
    if (fileName) {
      await deleteFileFromS3(resourceType, folder, fileName);
    }

    // Handle different file formats (GraphQL Yoga vs old graphql-upload)
    let buffer;
    let mimetype;

    if (resolvedFile.createReadStream) {
      // Old graphql-upload format
      const { createReadStream, mimetype: mt } = resolvedFile;
      mimetype = mt;
      const fileStream = createReadStream();
      const chunks = [];
      for await (const chunk of fileStream) {
        chunks.push(chunk);
      }
      buffer = Buffer.concat(chunks);
    } else if (resolvedFile instanceof File || resolvedFile.arrayBuffer) {
      // GraphQL Yoga format (File/Blob object)
      mimetype = resolvedFile.type;
      const arrayBuffer = await resolvedFile.arrayBuffer();
      buffer = Buffer.from(arrayBuffer);
    } else if (Buffer.isBuffer(resolvedFile)) {
      // Direct buffer
      buffer = resolvedFile;
      mimetype = 'application/octet-stream';
    } else if (resolvedFile.buffer) {
      // Object with buffer property
      buffer = resolvedFile.buffer;
      mimetype = resolvedFile.mimetype || resolvedFile.type || 'application/octet-stream';
    } else {
      // Try to handle as stream or other format
      try {
        if (typeof resolvedFile.arrayBuffer === 'function') {
          const arrayBuffer = await resolvedFile.arrayBuffer();
          buffer = Buffer.from(arrayBuffer);
          mimetype = resolvedFile.type || 'application/octet-stream';
        } else {
          throw new Error('Unsupported file format - cannot extract buffer');
        }
      } catch (error) {
        throw new Error('Unsupported file format - ' + error.message);
      }
    }

    if (compress && (mimetype.startsWith("image/") || mimetype === "application/octet-stream")) {
      // Compress image
      try {
        await compressImageAndUploadForS3(
          buffer,
          resourceType,
          folder,
          sanitizedFileName
        );
      } catch (error) {
        console.error("❌ Compression failed, uploading without compression:", error);
        await uploadImageWithoutCompressionForS3(
          buffer,
          resourceType,
          folder,
          sanitizedFileName,
          mimetype
        );
      }
    } else {
      // Upload without compression
      await uploadImageWithoutCompressionForS3(
        buffer,
        resourceType,
        folder,
        sanitizedFileName,
        mimetype
      );
    }

    let imageUrlGenerationAdditionalData = {};
    if (additionalUploadConfig?.expirationTimeInMinutes) {
      imageUrlGenerationAdditionalData.expirationTimeInMinutes =
        additionalUploadConfig.expirationTimeInMinutes;
    } else if (additionalUploadConfig?.expirationTimeInDays) {
      imageUrlGenerationAdditionalData.expirationTimeInDays =
        additionalUploadConfig.expirationTimeInDays;
    }

    imageObj = {
      name: sanitizedFileName,
      image_url: await generateS3FileUrl(resourceType, folder, sanitizedFileName, {
        ...imageUrlGenerationAdditionalData,
      }),
      time: "added " + moment().format("D MMMM YYYY"),
    };

    returnData.status = true;
    returnData.imageObj = imageObj;
    console.log(`✅ File uploaded successfully: ${sanitizedFileName}`);
    return returnData;
  } catch (err) {
    console.error("❌ Upload error:", err);
    return returnData;
  }
};

/**
 * Compress image and upload to S3
 */
async function compressImageAndUploadForS3(
  bufferData,
  resourceType,
  folder,
  fileName
) {
  console.log("🗜️  Original buffer size:", (bufferData.length / 1024).toFixed(2), "KB");

  const type = await fileType.fromBuffer(bufferData);
  if (!type || !type.mime.startsWith("image/")) {
    return await uploadBufferToS3(
      bufferData,
      resourceType,
      folder,
      fileName,
      type?.mime || "application/octet-stream"
    );
  }

  try {
    let toBeProcessedBufferData = bufferData;

    // Convert HEIC to JPEG
    if (type && type.mime === "image/heic") {
      console.log("🔄 HEIC detected, converting to JPEG...");
      toBeProcessedBufferData = await heicConvert({
        buffer: bufferData,
        format: "JPEG",
        quality: 0.8,
      });
    }

    const image = sharp(toBeProcessedBufferData);
    const meta = await image.metadata();
    let { format, width, size } = meta;

    let config = {
      jpeg: { quality: 80 },
      webp: { quality: 80 },
      png: {
        compressionLevel: 6,
        adaptiveFiltering: true,
        palette: true,
        quality: 80,
      },
    };

    // Ensure format is valid
    if (!config[format]) {
      format = "jpeg";
    }

    // Resize if width > 1080px
    width = width > 1080 ? 1080 : width;

    // Compress image
    const compressedBuffer = await image
      .resize(width)
      .toFormat(format, config[format])
      .toBuffer();

    console.log("✅ Compressed buffer size:", (compressedBuffer.length / 1024).toFixed(2), "KB");

    await uploadBufferToS3(
      compressedBuffer,
      resourceType,
      folder,
      fileName,
      `image/${format}`
    );

    console.log("✅ Image compressed and uploaded to S3 successfully!");
  } catch (error) {
    console.error("❌ Error compressing and uploading image:", error);
    throw error;
  }
}

/**
 * Upload image without compression
 */
async function uploadImageWithoutCompressionForS3(
  buffer,
  resourceType,
  folder,
  fileName,
  contentType = "application/octet-stream"
) {
  try {
    await uploadBufferToS3(buffer, resourceType, folder, fileName, contentType);
  } catch (error) {
    console.error("❌ Error uploading file to S3:", error);
    throw error;
  }
}

/**
 * Upload buffer to S3
 */
async function uploadBufferToS3(
  bufferData,
  resourceType,
  folder,
  fileName,
  contentType = ""
) {
  const s3Key = `${resourceType}/${folder}/${fileName}`;

  try {
    await s3Client.send(
      new PutObjectCommand({
        Bucket: S3_BUCKET_NAME,
        Key: s3Key,
        Body: bufferData,
        ContentType: contentType,
        ContentLength: bufferData.length,
      })
    );

    console.log("✅ File uploaded to S3:", s3Key);
    return {
      success: true,
      s3Url: generateS3FileUrl(resourceType, folder, fileName),
    };
  } catch (error) {
    console.error("❌ Error uploading buffer to S3:", error);
    throw error;
  }
}

/**
 * Check if file exists in S3
 */
const checkFileExistsInS3 = async (
  resourceType,
  folder,
  fileName,
  additionalData = {}
) => {
  try {
    const s3FilePath = `${resourceType}/${folder}/${fileName}`;
    const s3Url = generateS3FileUrl(resourceType, folder, fileName, additionalData);

    console.log(`🔍 Checking file: ${s3FilePath} in S3`);
    return s3Url;
  } catch (error) {
    console.error("❌ Error checking file existence in S3:", error);
    return false;
  }
};

/**
 * Delete file from S3
 */
const deleteFileFromS3 = async (resourceType, folder, fileName) => {
  const filePath = `${resourceType}/${folder}/${fileName}`;

  try {
    const isFileExist = await checkFileExistsInS3(resourceType, folder, fileName);
    if (isFileExist) {
      await s3Client.send(
        new DeleteObjectCommand({ Bucket: S3_BUCKET_NAME, Key: filePath })
      );
      console.log(`🗑️  Deleted ${filePath} from S3`);
    }
  } catch (error) {
    console.error(`❌ Error deleting ${filePath} from S3:`, error);
  }
};

/**
 * Upload base64 image to S3
 */
const uploadBase64ImgToS3 = async (resourceType, folder, base64Data) => {
  try {
    let newName = `${smallUuid()}.png`;
    const buffer = Buffer.from(base64Data, "base64");
    await uploadBufferToS3(buffer, resourceType, folder, newName, "image/png");
    return newName;
  } catch (error) {
    console.error("❌ Error uploading base64 image to S3:", error);
    return null;
  }
};

/**
 * Generate S3 file URL
 */
function generateS3FileUrl(resourceType, folder, fileName, additionalData = {}) {
  if (
    s3ProtectedFolderTypes.includes(resourceType) ||
    (additionalData && additionalData.generateSignedUrl)
  ) {
    const command = new GetObjectCommand({
      Bucket: S3_BUCKET_NAME,
      Key: `${resourceType}/${folder}/${fileName}`,
    });

    let expirationTime = 600; // Default 10 minutes
    if (additionalData?.expirationTimeInMinutes) {
      expirationTime = additionalData.expirationTimeInMinutes * 60;
    }
    if (additionalData?.expirationTimeInDays) {
      expirationTime = additionalData.expirationTimeInDays * 24 * 60 * 60;
    }

    return getSignedUrl(s3Client, command, { expiresIn: expirationTime });
  }

  return `${aws_cloudflare_endpoint}/${resourceType}/${folder}/${fileName}`;
}

/**
 * Copy file in S3
 */
const copyFileInS3 = async (
  sourceResourceType,
  sourceFolder,
  fileName,
  destinationResourceType,
  destinationFolder
) => {
  try {
    const sourceKey = `${sourceResourceType}/${sourceFolder}/${fileName}`;
    const fileExtension = fileName.split(".").pop();
    const newFileName = `${smallUuid()}.${fileExtension}`;
    const destinationKey = `${destinationResourceType}/${destinationFolder}/${newFileName}`;

    console.log(`📋 Copying file from ${sourceKey} to ${destinationKey}...`);

    await s3Client.send(
      new CopyObjectCommand({
        Bucket: S3_BUCKET_NAME,
        CopySource: `${S3_BUCKET_NAME}/${sourceKey}`,
        Key: destinationKey,
      })
    );

    const fileUrl = generateS3FileUrl(
      destinationResourceType,
      destinationFolder,
      newFileName
    );

    console.log("✅ File copied successfully");
    return {
      success: true,
      message: "File copied successfully",
      newFileName,
      fileUrl,
    };
  } catch (error) {
    console.error("❌ Error copying file in S3:", error);
    return {
      success: false,
      message: "Error copying file",
      error,
    };
  }
};

/**
 * Get file size from S3
 */
async function getFileSizeInKBFromS3(resourceType, folder, fileName) {
  try {
    const s3Key = `${resourceType}/${folder}/${fileName}`;
    const command = new HeadObjectCommand({
      Bucket: S3_BUCKET_NAME,
      Key: s3Key,
    });

    const response = await s3Client.send(command);
    const fileSizeInBytes = response?.ContentLength;
    return `${(fileSizeInBytes / 1024).toFixed(2)} KB`;
  } catch (error) {
    console.error("❌ Error getting file size from S3:", error);
    return "Unknown";
  }
}

module.exports = {
  uploadFileToS3,
  deleteFileFromS3,
  checkFileExistsInS3,
  uploadBase64ImgToS3,
  generateS3FileUrl,
  copyFileInS3,
  getFileSizeInKBFromS3,
};
