const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
  GraphQLInt,
} = require('graphql');
const {
  generateResponse,
  generateErrorResponse,
} = require('../../../helpers/api.helper');
const { requireAuth } = require('../../../helpers/auth.helper');
const { Property, Host, PropertyPhoto } = require('../../models');
const { deleteFileFromS3 } = require('../../../helpers/s3.helper');
const { S3_RESOURCES, getPropertyPhotoFolder } = require('../../../utils/resources');

/* ------------------------------------
  Response Type
------------------------------------ */
const DeletePropertyImageResponseType = new GraphQLObjectType({
  name: 'DeletePropertyImageResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
  },
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const deletePropertyImage = {
  type: DeletePropertyImageResponseType,
  args: {
    photoId: {
      type: new GraphQLNonNull(GraphQLInt),
      description: 'Photo ID to delete'
    },
  },
  async resolve(_parent, { photoId }, req) {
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
        Find photo with property ownership check
      ---------------------------- */
      const photo = await PropertyPhoto.findOne({
        where: { pro_pho_id: photoId },
        include: [{
          model: Property,
          as: 'property',
          attributes: ['pro_id'],
          include: [{
            model: Host,
            as: 'host',
            attributes: ['hot_id'],
            where: { hot_user_id: user.usr_id }
          }]
        }]
      });

      if (!photo) {
        return generateErrorResponse('Photo not found or unauthorized');
      }

      /* ---------------------------
        Delete file from S3
      ---------------------------- */
      await deleteFileFromS3(
        S3_RESOURCES.PROPERTIES,
        getPropertyPhotoFolder(photo.pro_pho_pro_id),
        photo.pro_pho_name
      );

      /* ---------------------------
        Delete photo record from database
      ---------------------------- */
      await PropertyPhoto.destroy({
        where: { pro_pho_id: photoId }
      });

      return generateResponse(true, 'Property image deleted successfully', null);
    } catch (error) {
      console.error('Error deleting property image:', error);
      return generateErrorResponse(error.message || 'Failed to delete property image');
    }
  },
};

module.exports = deletePropertyImage;
