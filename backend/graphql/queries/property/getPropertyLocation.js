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
const { Property, PropertyLocation, Host } = require('../../models');

/* ------------------------------------
  Address and Location Type
------------------------------------ */
const AddressLocationType = new GraphQLObjectType({
  name: 'PropertyAddressLocation',
  fields: {
    proloc_country: { type: GraphQLString },
    proloc_state: { type: GraphQLString },
    proloc_city: { type: GraphQLString },
    proloc_address_line1: { type: GraphQLString },
    proloc_address_line2: { type: GraphQLString },
    proloc_postal_code: { type: GraphQLString },
    proloc_latitude: { type: GraphQLFloat },
    proloc_longitude: { type: GraphQLFloat },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const GetPropertyLocationResponseType = new GraphQLObjectType({
  name: 'GetPropertyLocationResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: AddressLocationType },
  },
});

/* ------------------------------------
  MAIN QUERY
------------------------------------ */
const getPropertyLocation = {
  type: GetPropertyLocationResponseType,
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
        Verify property belongs to user
      ---------------------------- */
      const property = await Property.findOne({
        where: { 
          pro_id: propertyId,
          pro_hot_id: host.hot_id 
        },
        attributes: ['pro_id']
      });

      if (!property) {
        return generateErrorResponse('Property not found or unauthorized');
      }

      /* ---------------------------
        Fetch location data
      ---------------------------- */
      const location = await PropertyLocation.findOne({
        where: { proloc_pro_id: propertyId },
        attributes: [
          'proloc_country',
          'proloc_state',
          'proloc_city',
          'proloc_address_line1',
          'proloc_address_line2',
          'proloc_postal_code',
          'proloc_latitude',
          'proloc_longitude'
        ]
      });

      if (!location) {
        return generateErrorResponse('Location details not found');
      }

      /* ---------------------------
        Build response data
      ---------------------------- */
      const responseData = {
        proloc_country: location.proloc_country,
        proloc_state: location.proloc_state,
        proloc_city: location.proloc_city,
        proloc_address_line1: location.proloc_address_line1,
        proloc_address_line2: location.proloc_address_line2,
        proloc_postal_code: location.proloc_postal_code,
        proloc_latitude: location.proloc_latitude ? parseFloat(location.proloc_latitude) : null,
        proloc_longitude: location.proloc_longitude ? parseFloat(location.proloc_longitude) : null
      };

      return generateResponse(
        true,
        'Property location retrieved successfully',
        responseData
      );
    } catch (error) {
      console.error('Error getting property location:', error);
      return generateErrorResponse(error.message || 'Failed to get property location');
    }
  },
};

module.exports = getPropertyLocation;
