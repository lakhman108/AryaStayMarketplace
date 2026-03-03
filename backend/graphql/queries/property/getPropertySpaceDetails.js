const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
  GraphQLInt,
  GraphQLFloat,
} = require('graphql');
const {
  generateResponse,
  generateErrorResponse,
} = require('../../../helpers/api.helper');
const { requireAuth } = require('../../../helpers/auth.helper');
const { Property, Host } = require('../../models');

/* ------------------------------------
  Property Details Type
------------------------------------ */
const PropertyDetailsType = new GraphQLObjectType({
  name: 'PropertyDetails',
  fields: {
    pro_property_type: { type: GraphQLString },
    pro_total_floors: { type: GraphQLInt },
    pro_listing_floor: { type: GraphQLInt },
    pro_year_built: { type: GraphQLInt },
    pro_property_size: { type: GraphQLFloat },
    pro_size_unit: { type: GraphQLString },
  },
});

/* ------------------------------------
  Property Description Type
------------------------------------ */
const PropertyDescriptionType = new GraphQLObjectType({
  name: 'PropertyDescription',
  fields: {
    pro_description: { type: GraphQLString },
    pro_your_property: { type: GraphQLString },
    pro_guest_access: { type: GraphQLString },
    pro_interaction_guests: { type: GraphQLString },
    pro_other_details: { type: GraphQLString },
  },
});

/* ------------------------------------
  Property Space Details Data Type
------------------------------------ */
const PropertySpaceDetailsDataType = new GraphQLObjectType({
  name: 'PropertySpaceDetailsData',
  fields: {
    pro_id: { type: GraphQLInt },
    title: { type: GraphQLString },
    property_details: { type: PropertyDetailsType },
    description: { type: PropertyDescriptionType },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const GetPropertySpaceDetailsResponseType = new GraphQLObjectType({
  name: 'GetPropertySpaceDetailsResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: PropertySpaceDetailsDataType },
  },
});

/* ------------------------------------
  MAIN QUERY
------------------------------------ */
const getPropertySpaceDetails = {
  type: GetPropertySpaceDetailsResponseType,
  args: {
    propertyId: {
      type: new GraphQLNonNull(GraphQLInt),
      description: 'Property ID'
    }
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
        Find the host record for this user
      ---------------------------- */
      const host = await Host.findOne({
        where: { hot_user_id: user.usr_id },
        attributes: ['hot_id']
      });

      if (!host) {
        return generateErrorResponse('User is not a host');
      }

      /* ---------------------------
        Fetch property data
      ---------------------------- */
      const property = await Property.findOne({
        where: { 
          pro_id: propertyId,
          pro_hot_id: host.hot_id 
        },
        attributes: [
          'pro_id',
          'pro_title',
          'pro_property_type',
          'pro_description',
          'pro_your_property',
          'pro_guest_access',
          'pro_interaction_guests',
          'pro_other_details',
          'pro_total_floors',
          'pro_listing_floor',
          'pro_year_built',
          'pro_property_size',
          'pro_size_unit'
        ]
      });

      if (!property) {
        return generateErrorResponse('Property not found or unauthorized');
      }

      /* ---------------------------
        Build response data
      ---------------------------- */
      const responseData = {
        pro_id: property.pro_id,
        title: property.pro_title,
        property_details: {
          pro_property_type: property.pro_property_type,
          pro_total_floors: property.pro_total_floors,
          pro_listing_floor: property.pro_listing_floor,
          pro_year_built: property.pro_year_built,
          pro_property_size: property.pro_property_size ? parseFloat(property.pro_property_size) : null,
          pro_size_unit: property.pro_size_unit
        },
        description: {
          pro_description: property.pro_description,
          pro_your_property: property.pro_your_property,
          pro_guest_access: property.pro_guest_access,
          pro_interaction_guests: property.pro_interaction_guests,
          pro_other_details: property.pro_other_details
        }
      };

      return generateResponse(
        true,
        'Property space details retrieved successfully',
        responseData
      );
    } catch (error) {
      console.error('Error getting property space details:', error);
      return generateErrorResponse(error.message || 'Failed to get property space details');
    }
  },
};

module.exports = getPropertySpaceDetails;
