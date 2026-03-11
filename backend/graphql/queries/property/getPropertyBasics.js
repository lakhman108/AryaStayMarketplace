const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
  GraphQLInt,
} = require('graphql');
const { generateResponse, generateErrorResponse } = require('../../../helpers/api.helper');
const { Property, Host } = require('../../models');
const { requireAuth } = require('../../../helpers/auth.helper');

const PropertyBasicsType = new GraphQLObjectType({
  name: 'PropertyBasics',
  fields: {
    pro_id: { type: GraphQLInt },
    structure: { type: GraphQLString },
    privacy_type: { type: GraphQLString },
  },
});

const GetPropertyBasicsResponseType = new GraphQLObjectType({
  name: 'GetPropertyBasicsResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: PropertyBasicsType },
  },
});

const getPropertyBasics = {
  type: GetPropertyBasicsResponseType,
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
        attributes: ['pro_id', 'pro_structure', 'pro_privacy_type'],
        include: [{
          model: Host,
          as: 'host',
          where: { hot_user_id: authCheck.user.usr_id },
          attributes: [],
        }],
      });

      if (!property) {
        return generateErrorResponse('Property not found or unauthorized');
      }

      return generateResponse(true, 'Property basics retrieved successfully', {
        pro_id: property.pro_id,
        structure: property.pro_structure,
        privacy_type: property.pro_privacy_type,
      });
    } catch (error) {
      return generateErrorResponse(error.message || 'Error getting property basics');
    }
  },
};

module.exports = getPropertyBasics;
