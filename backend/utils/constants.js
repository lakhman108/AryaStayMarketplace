/**
 * Application Constants
 */

const { S3_RESOURCES } = require('./resources');

// S3 Protected Folder Types (require signed URLs)
const s3ProtectedFolderTypes = [
  S3_RESOURCES.PRIVATE_DOCUMENTS,
  S3_RESOURCES.DOCUMENTS,
  'user-documents',
  'confidential',
  'protected'
];

// AWS CloudFront/Cloudflare Endpoint
const aws_cloudflare_endpoint = process.env.AWS_CLOUDFLARE_ENDPOINT || 
  process.env.CLOUDFRONT_URL || 
  `https://${process.env.S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com`;

// File Upload Limits
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/heic'];
const ALLOWED_DOCUMENT_TYPES = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

// Image Compression Settings
const IMAGE_COMPRESSION = {
  maxWidth: 1080,
  quality: {
    jpeg: 80,
    webp: 80,
    png: 80,
  },
  compressionLevel: 6,
};

module.exports = {
  s3ProtectedFolderTypes,
  aws_cloudflare_endpoint,
  MAX_FILE_SIZE,
  ALLOWED_IMAGE_TYPES,
  ALLOWED_DOCUMENT_TYPES,
  IMAGE_COMPRESSION,
};
