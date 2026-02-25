const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
  GraphQLInt,
  GraphQLList,
} = require('graphql');
const {
  generateResponse,
  generateErrorResponse,
} = require('../../../helpers/api.helper');
const { requireAuth } = require('../../../helpers/auth.helper');
const { Property, Host, PropertyPhoto } = require('../../models');

/* ------------------------------------
  Property Photo Type
------------------------------------ */
const PropertyPhotoType = new GraphQLObjectType({
  name: 'PropertyPhoto',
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
const GetPropertyImagesResponseType = new GraphQLObjectType({
  name: 'GetPropertyImagesResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: new GraphQLList(PropertyPhotoType) },
  },
});

/* ------------------------------------
  MAIN QUERY
------------------------------------ */
const getPropertyImages = {
  type: GetPropertyImagesResponseType,
  args: {
    propertyId: {
      type: new GraphQLNonNull(GraphQLInt),
      description: 'Property ID'
    },
  },
  async resolve(_parent, { propertyId }, req) {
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
        attributes: ['pro_id'],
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
        Get all property photos
      ---------------------------- */
      const photos = await PropertyPhoto.findAll({
        where: { pro_pho_pro_id: propertyId },
        attributes: [
          'pro_pho_id',
          'pro_pho_pro_id',
          'pro_pho_name',
          'pro_pho_caption',
          'pro_pho_is_cover',
          'pro_pho_sort_order',
          'created_at'
        ],
        order: [
          ['pro_pho_is_cover', 'DESC'], // Cover image first
          ['pro_pho_sort_order', 'ASC'], // Then by sort order
          ['created_at', 'ASC']          // Then by creation date
        ]
      });

      /* ---------------------------
        Generate image URLs using virtual field
      ---------------------------- */
      const photosWithUrls = await Promise.all(
        photos.map(async (photo) => {
          // Use the model's getImageUrl method
          const imageUrl = await photo.getImageUrl();
          
          // Set the virtual field
          photo.image_url = imageUrl;

          return {
            pro_pho_id: photo.pro_pho_id,
            pro_pho_pro_id: photo.pro_pho_pro_id,
            pro_pho_name: photo.pro_pho_name,
            pro_pho_caption: photo.pro_pho_caption,
            pro_pho_is_cover: photo.pro_pho_is_cover,
            pro_pho_sort_order: photo.pro_pho_sort_order,
            image_url: imageUrl,
            created_at: photo.created_at,
          };
        })
      );

      return generateResponse(
        true,
        'Property images retrieved successfully',
        photosWithUrls
      );
    } catch (error) {
      console.error('Error getting property images:', error);
      return generateErrorResponse(error.message || 'Failed to get property images');
    }
  },
};

module.exports = getPropertyImages;
