const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
  GraphQLInt,
} = require('graphql');
const { generateResponse, generateErrorResponse } = require('../../../helpers/api.helper');
const { Property, Host, PropertyFloorPlan } = require('../../models');
const { requireAuth } = require('../../../helpers/auth.helper');

const FloorPlanType = new GraphQLObjectType({
  name: 'FloorPlan',
  fields: {
    bedrooms: { type: GraphQLInt },
    beds: { type: GraphQLInt },
    floor_number: { type: GraphQLInt },
    max_guests: { type: GraphQLInt },
    adults: { type: GraphQLInt },
    children: { type: GraphQLInt },
    infants: { type: GraphQLInt },
  },
});

const GetPropertyFloorPlanResponseType = new GraphQLObjectType({
  name: 'GetPropertyFloorPlanResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: FloorPlanType },
  },
});

const getPropertyFloorPlan = {
  type: GetPropertyFloorPlanResponseType,
  args: {
    propertyId: { type: new GraphQLNonNull(GraphQLInt) },
  },
  async resolve(_parent, { propertyId }, req) {
    try {
      const authCheck = await requireAuth(req);
      if (!authCheck.success) {
        return generateErrorResponse(authCheck.message);
      }

      const property = await Property.findOne({
        where: { pro_id: propertyId },
        attributes: ['pro_id'],
        include: [
          {
            model: Host,
            as: 'host',
            where: { hot_user_id: authCheck.user.usr_id },
            attributes: [],
          },
          {
            model: PropertyFloorPlan,
            as: 'floorPlans',
            attributes: [
              'pro_flop_bedrooms',
              'pro_flop_beds',
              'pro_flop_floor_number',
              'pro_flop_max_guests',
              'pro_flop_adults',
              'pro_flop_children',
              'pro_flop_infants',
            ],
            limit: 1,
          },
        ],
      });

      if (!property) {
        return generateErrorResponse('Property not found or unauthorized');
      }

      const floorPlan = property.floorPlans && property.floorPlans[0];

      return generateResponse(true, 'Floor plan retrieved successfully', floorPlan ? {
        bedrooms: floorPlan.pro_flop_bedrooms,
        beds: floorPlan.pro_flop_beds,
        floor_number: floorPlan.pro_flop_floor_number,
        max_guests: floorPlan.pro_flop_max_guests,
        adults: floorPlan.pro_flop_adults,
        children: floorPlan.pro_flop_children,
        infants: floorPlan.pro_flop_infants,
      } : null);
    } catch (error) {
      return generateErrorResponse(error.message || 'Error getting floor plan');
    }
  },
};

module.exports = getPropertyFloorPlan;
