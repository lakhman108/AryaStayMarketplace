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

const PropertyInstantBookType = new GraphQLObjectType({
  name: 'PropertyInstantBook',
  fields: {
    pro_id: { type: GraphQLInt },
    instant_book: { type: GraphQLBoolean },
  },
});

const GetPropertyInstantBookResponseType = new GraphQLObjectType({
  name: 'GetPropertyInstantBookResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: PropertyInstantBookType },
  },
});

const getPropertyInstantBook = {
  type: GetPropertyInstantBookResponseType,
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
        attributes: ['pro_id', 'pro_instant_book'],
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

      return generateResponse(true, 'Instant book setting retrieved successfully', {
        pro_id: property.pro_id,
        instant_book: property.pro_instant_book,
      });
    } catch (error) {
      return generateErrorResponse(error.message || 'Error getting instant book setting');
    }
  },
};

module.exports = getPropertyInstantBook;
