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

const PropertyDescriptionDataType = new GraphQLObjectType({
  name: 'PropertyDescriptionData',
  fields: {
    pro_id: { type: GraphQLInt },
    title: { type: GraphQLString },
    description: { type: GraphQLString },
    your_property: { type: GraphQLString },
    guest_access: { type: GraphQLString },
    interaction_guests: { type: GraphQLString },
    other_details: { type: GraphQLString },
  },
});

const GetPropertyDescriptionResponseType = new GraphQLObjectType({
  name: 'GetPropertyDescriptionResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: PropertyDescriptionDataType },
  },
});

const getPropertyDescription = {
  type: GetPropertyDescriptionResponseType,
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
        attributes: [
          'pro_id',
          'pro_title',
          'pro_description',
          'pro_your_property',
          'pro_guest_access',
          'pro_interaction_guests',
          'pro_other_details',
        ],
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

      return generateResponse(true, 'Property description retrieved successfully', {
        pro_id: property.pro_id,
        title: property.pro_title,
        description: property.pro_description,
        your_property: property.pro_your_property,
        guest_access: property.pro_guest_access,
        interaction_guests: property.pro_interaction_guests,
        other_details: property.pro_other_details,
      });
    } catch (error) {
      return generateErrorResponse(error.message || 'Error getting property description');
    }
  },
};

module.exports = getPropertyDescription;
