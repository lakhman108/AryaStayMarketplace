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
    hostId: { type: new GraphQLNonNull(GraphQLInt) }
  },
  resolve: async (_parent, { hostId }, { req }) => {
    try {
      // Check authentication
      const authCheck = await requireAuth(req);
      if (!authCheck.success) {
        return generateErrorResponse(authCheck.message);
      }

      const user = authCheck.user;

      // Verify host exists and belongs to user
      const host = await Host.findOne({
        where: {
          hot_id: hostId,
          hot_user_id: user.usr_id
        },
        attributes: ['hot_id'] // Only fetch the ID for verification
      });

      if (!host) {
        return generateErrorResponse('Host not found or unauthorized');
      }

      // Create draft property
      const property = await Property.create({
        pro_hot_id: hostId,
        pro_status: 'draft'
      });

      // Initialize all listing steps
      await initializePropertySteps(property.pro_id);

      // Get next step
      const nextStep = await getNextStep(property.pro_id);

      const responseData = {
        pro_id: property.pro_id,
        pro_status: property.pro_status,
        next_step: nextStep,
        message: 'Property draft created successfully'
      };

      return generateResponse(true, 'Property draft created successfully', responseData);
    } catch (error) {
      console.error('Error creating property draft:', error);
      return generateErrorResponse(error.message || 'Failed to create property draft');
    }
  }
};

module.exports = createPropertyDraft;
