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
const { Property, PropertyLocation, PropertyPhoto, PropertyPricing, Host } = require('../../models');

/* ------------------------------------
  Property Photo Type
------------------------------------ */
const PropertyPhotoType = new GraphQLObjectType({
  name: 'UserPropertyListingPhoto',
  fields: {
    pro_pho_id: { type: GraphQLInt },
    pro_pho_name: { type: GraphQLString },
    image_url: { type: GraphQLString },
  },
});

/* ------------------------------------
  Property Location Type
------------------------------------ */
const PropertyLocationType = new GraphQLObjectType({
  name: 'UserPropertyListingLocation',
  fields: {
    proloc_city: { type: GraphQLString },
    proloc_state: { type: GraphQLString },
    proloc_country: { type: GraphQLString },
    proloc_address_line1: { type: GraphQLString },
  },
});

/* ------------------------------------
  Property Listing Type
------------------------------------ */
const PropertyListingType = new GraphQLObjectType({
  name: 'UserPropertyListing',
  fields: {
    pro_id: { type: GraphQLInt },
    pro_title: { type: GraphQLString },
    pro_description: { type: GraphQLString },
    pro_property_type: { type: GraphQLString },
    pro_status: { type: GraphQLString },
    base_price: { type: GraphQLString },
    currency: { type: GraphQLString },
    location: { type: PropertyLocationType },
    firstPhoto: { type: PropertyPhotoType },
  },
});

/* ------------------------------------
  Pagination Info Type
------------------------------------ */
const PaginationInfoType = new GraphQLObjectType({
  name: 'PropertyListingPaginationInfo',
  fields: {
    total: { type: GraphQLInt },
    currentPage: { type: GraphQLInt },
    totalPages: { type: GraphQLInt },
  },
});

/* ------------------------------------
  Data Type with Pagination
------------------------------------ */
const PropertyListingsDataType = new GraphQLObjectType({
  name: 'PropertyListingsData',
  fields: {
    properties: { type: new GraphQLList(PropertyListingType) },
    pagination: { type: PaginationInfoType },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const GetUserPropertyListingsResponseType = new GraphQLObjectType({
  name: 'GetUserPropertyListingsResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: PropertyListingsDataType },
  },
});

/* ------------------------------------
  MAIN QUERY
------------------------------------ */
const getUserPropertyListings = {
  type: GetUserPropertyListingsResponseType,
  args: {
    page: { 
      type: GraphQLInt, 
      defaultValue: 1,
      description: 'Page number (starts from 1)'
    },
    limit: { 
      type: GraphQLInt, 
      defaultValue: 10,
      description: 'Number of items per page'
    }
  },
  async resolve(_parent, { page, limit }, req) {
    try {
      /* ---------------------------
        Auth Check
      ---------------------------- */
      const authCheck = await requireAuth(req);
      if (!authCheck.success) {
        return generateErrorResponse(authCheck.message);
      }

      const user = authCheck.user;

      // Validate pagination params
      const currentPage = Math.max(1, page);
      const itemsPerPage = Math.min(Math.max(1, limit), 100); // Max 100 items per page
      const offset = (currentPage - 1) * itemsPerPage;

      /* ---------------------------
        Find the host record for this user
      ---------------------------- */
      const host = await Host.findOne({
        where: { hot_user_id: user.usr_id },
        attributes: ['hot_id']
      });

      if (!host) {
        // User is not a host yet, return empty array
        return generateResponse(true, 'No properties found', {
          properties: [],
          pagination: {
            total: 0,
            currentPage: currentPage,
            totalPages: 0
          }
        });
      }

      /* ---------------------------
        Fetch properties with location and photos (with count)
      ---------------------------- */
      const { count: totalCount, rows: properties } = await Property.findAndCountAll({
        where: { pro_hot_id: host.hot_id },
        attributes: ['pro_id', 'pro_title', 'pro_description', 'pro_property_type', 'pro_status'],
        include: [
          {
            model: PropertyLocation,
            as: 'location',
            attributes: ['proloc_city', 'proloc_state', 'proloc_country', 'proloc_address_line1']
          },
          {
            model: PropertyPhoto,
            as: 'photos',
            attributes: ['pro_pho_id', 'pro_pho_name', 'pro_pho_pro_id'],
            limit: 1,
            order: [['pro_pho_sort_order', 'ASC']],
            separate: true
          },
          {
            model: PropertyPricing,
            as: 'pricing',
            attributes: ['pro_pri_base_price', 'pro_pri_currency']
          }
        ],
        order: [['created_at', 'DESC']],
        limit: itemsPerPage,
        offset: offset
      });

      const totalPages = Math.ceil(totalCount / itemsPerPage);

      /* ---------------------------
        Get image URLs for the first photo of each property
      ---------------------------- */
      const propertiesWithUrls = await Promise.all(
        properties.map(async (property) => {
          const propertyData = property.toJSON();
          
          // Process first photo - use the instance directly
          if (property.photos && property.photos.length > 0) {
            const photoInstance = property.photos[0];
            const imageUrl = await photoInstance.getImageUrl();
            
            propertyData.firstPhoto = {
              pro_pho_id: photoInstance.pro_pho_id,
              pro_pho_name: photoInstance.pro_pho_name,
              image_url: imageUrl
            };
          } else {
            propertyData.firstPhoto = null;
          }
          
          // Add pricing data
          if (propertyData.pricing) {
            propertyData.base_price = propertyData.pricing.pro_pri_base_price;
            propertyData.currency = propertyData.pricing.pro_pri_currency;
            delete propertyData.pricing;
          } else {
            propertyData.base_price = null;
            propertyData.currency = 'INR';
          }
          
          // Remove photos array from response
          delete propertyData.photos;
          
          return propertyData;
        })
      );

      return generateResponse(
        true,
        'Property listings retrieved successfully',
        {
          properties: propertiesWithUrls,
          pagination: {
            total: totalCount,
            currentPage: currentPage,
            totalPages: totalPages
          }
        }
      );
    } catch (error) {
      console.error('Error fetching user property listings:', error);
      return generateErrorResponse(error.message || 'Failed to fetch property listings');
    }
  },
};

module.exports = getUserPropertyListings;
