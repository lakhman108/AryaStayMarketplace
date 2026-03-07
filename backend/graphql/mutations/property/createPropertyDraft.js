const { GraphQLNonNull, GraphQLInt, GraphQLObjectType, GraphQLString, GraphQLBoolean } = require('graphql');
const { PropertyDraftResponseType } = require('../../types/propertyTypes');
const { Property, Host, PropertyListingStep } = require('../../models');
const { initializePropertySteps, getNextStep } = require('../../../helpers/listingSteps');
const { generateResponse, generateErrorResponse } = require('../../../helpers/api.helper');
const { requireAuth } = require('../../../helpers/auth.helper');

/* ------------------------------------
  Response Type
------------------------------------ */
const CreatePropertyDraftResponseType = new GraphQLObjectType({
  name: 'CreatePropertyDraftResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: PropertyDraftResponseType }
  }
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const createPropertyDraft = {
  type: CreatePropertyDraftResponseType,
  args: {
    hostId: { type: GraphQLInt }
  },
  resolve: async (_parent, { hostId }, { req }) => {
    try {
      const authCheck = await requireAuth(req);
      if (!authCheck.success) {
        return generateErrorResponse(authCheck.message);
      }

      const user = authCheck.user;

      let host = await Host.findOne({
        where: { hot_user_id: user.usr_id },
        attributes: ['hot_id']
      });

      if (!host) {
        host = await Host.create({
          hot_user_id: user.usr_id
        });
      }

      const property = await Property.create({
        pro_hot_id: host.hot_id,
        pro_status: 'draft'
      });

      await initializePropertySteps(property.pro_id);

      const nextStep = await getNextStep(property.pro_id);

      const responseData = {
        pro_id: property.pro_id,
        pro_status: property.pro_status,
        next_step: nextStep,
        message: 'Property draft created successfully'
      };

      return generateResponse(true, 'Property draft created successfully', responseData);
    } catch (error) {
      return generateErrorResponse(error.message || 'Failed to create property draft');
    }
  }
};

module.exports = createPropertyDraft;
