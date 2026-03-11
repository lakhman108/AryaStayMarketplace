const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
  GraphQLInt,
  GraphQLList,
} = require('graphql');
const { generateResponse, generateErrorResponse } = require('../../../helpers/api.helper');
const { Property, Host, PropertyBathroom } = require('../../models');
const { requireAuth } = require('../../../helpers/auth.helper');

const BathroomType = new GraphQLObjectType({
  name: 'Bathroom',
  fields: {
    id: { type: GraphQLInt },
    bathroom_count: { type: GraphQLInt },
    bathroom_type: { type: GraphQLString },
  },
});

const GetPropertyBathroomsResponseType = new GraphQLObjectType({
  name: 'GetPropertyBathroomsResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: new GraphQLList(BathroomType) },
  },
});

const getPropertyBathrooms = {
  type: GetPropertyBathroomsResponseType,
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
            model: PropertyBathroom,
            as: 'bathrooms',
            attributes: ['pro_bath_id', 'pro_bath_bathroom_count', 'pro_bath_bathroom_type'],
          },
        ],
      });

      if (!property) {
        return generateErrorResponse('Property not found or unauthorized');
      }

      const bathrooms = property.bathrooms ? property.bathrooms.map(b => ({
        id: b.pro_bath_id,
        bathroom_count: b.pro_bath_bathroom_count,
        bathroom_type: b.pro_bath_bathroom_type,
      })) : [];

      return generateResponse(true, 'Bathrooms retrieved successfully', bathrooms);
    } catch (error) {
      return generateErrorResponse(error.message || 'Error getting bathrooms');
    }
  },
};

module.exports = getPropertyBathrooms;
