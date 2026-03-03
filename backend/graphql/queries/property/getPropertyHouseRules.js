const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
  GraphQLInt,
} = require('graphql');
const GraphQLJSON = require('../../scalars/JSON');
const {
  generateResponse,
  generateErrorResponse,
} = require('../../../helpers/api.helper');
const { requireAuth } = require('../../../helpers/auth.helper');
const { Property, PropertyFloorPlan, Host } = require('../../models');

/* ------------------------------------
  Pets Type
------------------------------------ */
const PetsType = new GraphQLObjectType({
  name: 'PropertyPets',
  fields: {
    allowed: { type: GraphQLBoolean },
    number_of_pets: { type: GraphQLInt },
  },
});

/* ------------------------------------
  Quiet Hours Type
------------------------------------ */
const QuietHoursType = new GraphQLObjectType({
  name: 'PropertyQuietHours',
  fields: {
    enabled: { type: GraphQLBoolean },
    start_time: { type: GraphQLString },
    end_time: { type: GraphQLString },
  },
});

/* ------------------------------------
  Guest Capacity Type
------------------------------------ */
const GuestCapacityType = new GraphQLObjectType({
  name: 'GuestCapacity',
  fields: {
    max_guests: { type: GraphQLInt },
    adults: { type: GraphQLInt },
    children: { type: GraphQLInt },
    infants: { type: GraphQLInt },
    bedrooms: { type: GraphQLInt },
    beds: { type: GraphQLInt },
  },
});

/* ------------------------------------
  House Rules Data Type
------------------------------------ */
const HouseRulesDataType = new GraphQLObjectType({
  name: 'HouseRulesData',
  fields: {
    pets: { type: PetsType },
    quiet_hours: { type: QuietHoursType },
    eventsAllowed: { type: GraphQLBoolean },
    smokingAllowed: { type: GraphQLBoolean },
    commercialPhotographyAllowed: { type: GraphQLBoolean },
    guest_capacity: { type: GuestCapacityType },
    additional_data: { type: GraphQLJSON },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const GetPropertyHouseRulesResponseType = new GraphQLObjectType({
  name: 'GetPropertyHouseRulesResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: HouseRulesDataType },
  },
});

/* ------------------------------------
  MAIN QUERY
------------------------------------ */
const getPropertyHouseRules = {
  type: GetPropertyHouseRulesResponseType,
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
        Verify property belongs to user and fetch additional_data
      ---------------------------- */
      const property = await Property.findOne({
        where: { 
          pro_id: propertyId,
          pro_hot_id: host.hot_id 
        },
        attributes: ['pro_id', 'pro_additional_data']
      });

      if (!property) {
        return generateErrorResponse('Property not found or unauthorized');
      }

      /* ---------------------------
        Fetch guest capacity from floor plan
      ---------------------------- */
      const floorPlan = await PropertyFloorPlan.findOne({
        where: { pro_flop_pro_id: propertyId },
        attributes: [
          'pro_flop_max_guests',
          'pro_flop_adults',
          'pro_flop_children',
          'pro_flop_infants',
          'pro_flop_bedrooms',
          'pro_flop_beds'
        ]
      });

      /* ---------------------------
        Build response data
      ---------------------------- */
      const additionalData = property.pro_additional_data || {};

      const responseData = {
        pets: additionalData.pets || { allowed: false },
        quiet_hours: additionalData.quiet_hours || { enabled: false },
        eventsAllowed: additionalData.eventsAllowed || false,
        smokingAllowed: additionalData.smokingAllowed || false,
        commercialPhotographyAllowed: additionalData.commercialPhotographyAllowed || false,
        guest_capacity: floorPlan ? {
          max_guests: floorPlan.pro_flop_max_guests,
          adults: floorPlan.pro_flop_adults,
          children: floorPlan.pro_flop_children,
          infants: floorPlan.pro_flop_infants,
          bedrooms: floorPlan.pro_flop_bedrooms,
          beds: floorPlan.pro_flop_beds
        } : null,
        additional_data: additionalData
      };

      return generateResponse(
        true,
        'Property house rules retrieved successfully',
        responseData
      );
    } catch (error) {
      console.error('Error getting property house rules:', error);
      return generateErrorResponse(error.message || 'Failed to get property house rules');
    }
  },
};

module.exports = getPropertyHouseRules;
