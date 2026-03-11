const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
  GraphQLList,
  GraphQLInt,
} = require('graphql');
const {
  generateResponse,
  generateErrorResponse,
} = require('../../../helpers/api.helper');
const { Property, PropertyListingStep } = require('../../models');
const { requireAuth } = require('../../../helpers/auth.helper');

/* ------------------------------------
  Listing Step Type
------------------------------------ */
const IncompletePropertyListingStepType = new GraphQLObjectType({
  name: 'IncompletePropertyListingStep',
  fields: {
    step_id: { type: GraphQLInt },
    step_name: { type: GraphQLString },
    is_completed: { type: GraphQLBoolean },
  },
});

/* ------------------------------------
  Incomplete Property Type
------------------------------------ */
const IncompletePropertyType = new GraphQLObjectType({
  name: 'IncompleteProperty',
  fields: {
    pro_id: { type: GraphQLInt },
    pro_title: { type: GraphQLString },
    pro_status: { type: GraphQLString },
    completed_steps: { type: GraphQLInt },
    total_steps: { type: GraphQLInt },
    next_step: { type: GraphQLString },
    listing_steps: { type: new GraphQLList(IncompletePropertyListingStepType) },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const GetIncompletePropertiesResponseType = new GraphQLObjectType({
  name: 'GetIncompletePropertiesResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: new GraphQLList(IncompletePropertyType) },
  },
});

/* ------------------------------------
  MAIN QUERY
------------------------------------ */
const getIncompleteProperties = {
  type: GetIncompletePropertiesResponseType,
  args: {},
  async resolve(_parent, _args, req) {
    try {
      /* ---------------------------
        Check authentication
      ---------------------------- */
      console.log("getIncompleteProperties",req);
      const authCheck = await requireAuth(req);
      if (!authCheck.success) {
        return generateErrorResponse(authCheck.message);
      }

      const user = authCheck.user;

      /* ---------------------------
        Get all draft properties for the user
      ---------------------------- */
      const { Host } = require('../../models');
      
      const properties = await Property.findAll({
        where: {
          pro_status: 'draft' // Only get incomplete properties
        },
        attributes: ['pro_id', 'pro_title', 'pro_status'],
        include: [
          {
            model: Host,
            as: 'host',
            where: { hot_user_id: user.usr_id },
            attributes: []
          },
          {
            model: PropertyListingStep,
            as: 'listingSteps',
            attributes: ['pls_id', 'pls_step_key', 'pls_is_completed'],
            required: false
          }
        ],
        order: [['created_at', 'DESC']]
      });

      /* ---------------------------
        Format response
      ---------------------------- */
      const formattedProperties = properties.map(property => {
        const steps = property.listingSteps || [];
        const completedSteps = steps.filter(s => s.pls_is_completed).length;
        const totalSteps = steps.length;
        
        // Find next incomplete step
        const nextStep = steps.find(s => !s.pls_is_completed);

        return {
          pro_id: property.pro_id,
          pro_title: property.pro_title || 'Untitled Property',
          pro_status: property.pro_status,
          completed_steps: completedSteps,
          total_steps: totalSteps,
          next_step: nextStep ? nextStep.pls_step_key : null,
          listing_steps: steps.map(step => ({
            step_id: step.pls_id,
            step_name: step.pls_step_key,
            is_completed: step.pls_is_completed
          }))
        };
      });

      return generateResponse(
        true,
        'Incomplete properties retrieved successfully',
        formattedProperties
      );
    } catch (error) {
      console.error('Error getting incomplete properties:', error);
      return generateErrorResponse(error.message || 'Error getting incomplete properties');
    }
  },
};

module.exports = getIncompleteProperties;
