const { GraphQLNonNull, GraphQLInt, GraphQLObjectType, GraphQLList, GraphQLString, GraphQLBoolean } = require('graphql');
const { Property, Host, PropertyListingStep } = require('../../models');
const { getCompletedSteps, getNextStep } = require('../../../helpers/listingSteps');
const { generateResponse, generateErrorResponse } = require('../../../helpers/api.helper');
const { requireAuth } = require('../../../helpers/auth.helper');

const PropertyProgressDataType = new GraphQLObjectType({
  name: 'PropertyProgressData',
  fields: {
    pro_id: { type: GraphQLInt },
    pro_status: { type: GraphQLString },
    completed_steps: { type: new GraphQLList(GraphQLString) },
    next_step: { type: GraphQLString },
    total_steps: { type: GraphQLInt },
    completed_count: { type: GraphQLInt }
  }
});

const PropertyProgressResponseType = new GraphQLObjectType({
  name: 'PropertyProgressResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: PropertyProgressDataType }
  }
});

const getPropertyProgress = {
  type: PropertyProgressResponseType,
  args: {
    propertyId: { type: new GraphQLNonNull(GraphQLInt) }
  },
  resolve: async (_parent, { propertyId }, { req }) => {
    try {
      console.log("request data",req);
      // Check authentication
      const authCheck = await requireAuth(req);
      if (!authCheck.success) {
        return generateErrorResponse(authCheck.message);
      }

      const user = authCheck.user;
console.log("user",user);
      // Verify property exists and belongs to user
      const property = await Property.findOne({
        where: { pro_id: propertyId },
        attributes: ['pro_id', 'pro_status'], // Only fetch needed fields
        include: [{
          model: Host,
          as: 'host',
          attributes: ['hot_id'], // Only fetch ID for verification
          where: { hot_user_id: user.usr_id }
        }]
      });
console.log("property fetch data",property);
      if (!property) {
        return generateErrorResponse('Property not found or unauthorized');
      }

      // Get progress data
      const completedSteps = await getCompletedSteps(propertyId);
      const nextStep = await getNextStep(propertyId);
      
      const totalSteps = await PropertyListingStep.count({
        where: { pls_pro_id: propertyId }
      });

      const responseData = {
        pro_id: property.pro_id,
        pro_status: property.pro_status,
        completed_steps: completedSteps,
        next_step: nextStep,
        total_steps: totalSteps,
        completed_count: completedSteps.length
      };

      return generateResponse(true, 'Property progress retrieved successfully', responseData);
    } catch (error) {
      console.error('Error getting property progress:', error);
      return generateErrorResponse(error.message || 'Failed to get property progress');
    }
  }
};

module.exports = getPropertyProgress;
