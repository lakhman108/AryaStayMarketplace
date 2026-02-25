const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
  GraphQLInt,
} = require('graphql');
const GraphQLUpload = require('../../scalars/Upload');
const {
  generateResponse,
  generateErrorResponse,
} = require('../../../helpers/api.helper');
const { requireAuth } = require('../../../helpers/auth.helper');
const { Property, Host, PropertyPhoto } = require('../../models');
const { uploadFileToS3 } = require('../../../helpers/s3.helper');
const { S3_RESOURCES, getPropertyPhotoFolder } = require('../../../utils/resources');

/* ------------------------------------
  Uploaded Photo Type
------------------------------------ */
const UploadedPhotoType = new GraphQLObjectType({
  name: 'UploadedPhoto',
  fields: {
    pro_pho_id: { type: GraphQLInt },
    pro_pho_pro_id: { type: GraphQLInt },
    pro_pho_name: { type: GraphQLString },
    pro_pho_caption: { type: GraphQLString },
    pro_pho_is_cover: { type: GraphQLBoolean },
    pro_pho_sort_order: { type: GraphQLInt },
    image_url: { type: GraphQLString },
    created_at: { type: GraphQLString },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const UploadPropertyImageResponseType = new GraphQLObjectType({
  name: 'UploadPropertyImageResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: UploadedPhotoType },
  },
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const uploadPropertyImage = {
  type: UploadPropertyImageResponseType,
  args: {
    propertyId: {
      type: new GraphQLNonNull(GraphQLInt),
      description: 'Property ID'
    },
    file: {
      type: new GraphQLNonNull(GraphQLUpload),
      description: 'Image file to upload'
    },
    caption: {
      type: GraphQLString,
      description: 'Image caption (optional)'
    },
    isCover: {
      type: GraphQLBoolean,
      description: 'Set as cover image',
      defaultValue: false
    },
    sortOrder: {
      type: GraphQLInt,
      description: 'Sort order for the image',
      defaultValue: 0
    },
  },
  async resolve(_parent, { propertyId, file, caption, isCover, sortOrder }, req) {
    try {
      /* ---------------------------
        Auth Check
      ---------------------------- */
      const authCheck = await requireAuth(req);
      if (!authCheck.success) {
        return generateErrorResponse(authCheck.message);
      }

      const user = authCheck.user;

      /* ---------------------------
        Verify property exists and belongs to user
      ---------------------------- */
      const property = await Property.findOne({
        where: { pro_id: propertyId },
        attributes: ['pro_id', 'pro_status'],
        include: [{
          model: Host,
          as: 'host',
          attributes: ['hot_id'],
          where: { hot_user_id: user.usr_id }
        }]
      });

      if (!property) {
        return generateErrorResponse('Property not found or unauthorized');
      }

      /* ---------------------------
        If setting as cover, unset other cover images
      ---------------------------- */
      if (isCover) {
        await PropertyPhoto.update(
          { pro_pho_is_cover: false },
          { where: { pro_pho_pro_id: propertyId } }
        );
      }

      /* ---------------------------
        Upload file to S3
      ---------------------------- */
      const uploadResult = await uploadFileToS3(
        file,
        S3_RESOURCES.PROPERTIES,
        getPropertyPhotoFolder(propertyId),
        '',                              
        true,                           
        { expirationTimeInDays: 365 }  
      );

      if (!uploadResult.status) {
        return generateErrorResponse('Failed to upload image to S3');
      }

      /* ---------------------------
        Save photo record to database
      ---------------------------- */
      const photoRecord = await PropertyPhoto.create({
        pro_pho_pro_id: propertyId,
        pro_pho_name: uploadResult.imageObj.name,
        pro_pho_caption: caption || null,
        pro_pho_is_cover: isCover,
        pro_pho_sort_order: sortOrder,
      });

      /* ---------------------------
        Prepare response data
      ---------------------------- */
      const responseData = {
        pro_pho_id: photoRecord.pro_pho_id,
        pro_pho_pro_id: photoRecord.pro_pho_pro_id,
        pro_pho_name: photoRecord.pro_pho_name,
        pro_pho_caption: photoRecord.pro_pho_caption,
        pro_pho_is_cover: photoRecord.pro_pho_is_cover,
        pro_pho_sort_order: photoRecord.pro_pho_sort_order,
        image_url: uploadResult.imageObj.image_url,
        created_at: photoRecord.created_at,
      };

      return generateResponse(
        true,
        'Property image uploaded successfully',
        responseData
      );
    } catch (error) {
      console.error('Error uploading property image:', error);
      return generateErrorResponse(error.message || 'Failed to upload property image');
    }
  },
};

module.exports = uploadPropertyImage;
