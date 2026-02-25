const { GraphQLNonNull, GraphQLInt, GraphQLObjectType, GraphQLString, GraphQLBoolean } = require('graphql');
const { 
  SaveListingStepResponseType, 
  ListingStepEnum, 
  ListingStepInputType 
} = require('../../types/propertyTypes');
const {
  Property,
  Host,
  PropertyLocation,
  PropertyFloorPlan,
  PropertyBathroom,
  PropertyPhoto,
  PropertyPricing,
  PropertyWeekendPricing,
  PropertyDiscount,
  PropertyListingStep,
  sequelize
} = require('../../models');
const {
  LISTING_STEPS,
  CHAPTER_STEPS,
  markStepCompleted,
  getNextStep,
  areAllStepsCompleted,
  getCompletedSteps
} = require('../../../helpers/listingSteps');
const { generateResponse, generateErrorResponse } = require('../../../helpers/api.helper');
const { requireAuth } = require('../../../helpers/auth.helper');

/* ------------------------------------
  Response Type
------------------------------------ */
const SaveListingStepFullResponseType = new GraphQLObjectType({
  name: 'SaveListingStepFullResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: SaveListingStepResponseType }
  }
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const saveListingStep = {
  type: SaveListingStepFullResponseType,
  args: {
    propertyId: { type: new GraphQLNonNull(GraphQLInt) },
    step: { type: new GraphQLNonNull(ListingStepEnum) },
    payload: { type: ListingStepInputType }
  },
  resolve: async (_parent, { propertyId, step, payload }, { req }) => {
    const transaction = await sequelize.transaction();

    try {
      // Check authentication
      const authCheck = await requireAuth(req);
      if (!authCheck.success) {
        await transaction.rollback();
        return generateErrorResponse(authCheck.message);
      }

      const user = authCheck.user;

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

      if (!property) {
        await transaction.rollback();
        return generateErrorResponse('Property not found or unauthorized');
      }

      // Process step based on type
      switch (step) {
        case LISTING_STEPS.CHAPTER_ABOUT_YOUR_PLACE:
        case LISTING_STEPS.CHAPTER_STAND_OUT:
        case LISTING_STEPS.CHAPTER_FINISH_SETUP:
          // Chapter steps - no data to save
          await markStepCompleted(propertyId, step);
          break;

        case LISTING_STEPS.STRUCTURE:
          if (!payload?.structure) {
            await transaction.rollback();
            return generateErrorResponse('Structure is required');
          }
          await property.update({ pro_structure: payload.structure }, { transaction });
          await markStepCompleted(propertyId, step);
          break;

        case LISTING_STEPS.PRIVACY_TYPE:
          if (!payload?.privacy_type) {
            await transaction.rollback();
            return generateErrorResponse('Privacy type is required');
          }
          await property.update({ pro_privacy_type: payload.privacy_type }, { transaction });
          await markStepCompleted(propertyId, step);
          break;

        case LISTING_STEPS.LOCATION:
          if (!payload?.location) {
            await transaction.rollback();
            return generateErrorResponse('Location data is required');
          }
          await PropertyLocation.upsert({
            proloc_pro_id: propertyId,
            proloc_country: payload.location.country,
            proloc_state: payload.location.state,
            proloc_city: payload.location.city,
            proloc_address_line1: payload.location.address_line1,
            proloc_address_line2: payload.location.address_line2,
            proloc_postal_code: payload.location.postal_code,
            proloc_latitude: payload.location.latitude,
            proloc_longitude: payload.location.longitude
          }, { transaction });
          await markStepCompleted(propertyId, step);
          break;

        case LISTING_STEPS.FLOOR_PLAN:
          if (!payload?.floor_plan) {
            await transaction.rollback();
            return generateErrorResponse('Floor plan data is required');
          }
          await PropertyFloorPlan.create({
            pro_flop_pro_id: propertyId,
            pro_flop_bedrooms: payload.floor_plan.bedrooms || 0,
            pro_flop_beds: payload.floor_plan.beds || 0,
            pro_flop_floor_number: payload.floor_plan.floor_number,
            pro_flop_max_guests: payload.floor_plan.max_guests || 1,
            pro_flop_adults: payload.floor_plan.adults || 1,
            pro_flop_children: payload.floor_plan.children || 0,
            pro_flop_infants: payload.floor_plan.infants || 0
          }, { transaction });
          await markStepCompleted(propertyId, step);
          break;

        case LISTING_STEPS.BATHROOMS:
          if (!payload?.bathrooms || payload.bathrooms.length === 0) {
            await transaction.rollback();
            return generateErrorResponse('Bathroom data is required');
          }
          for (const bathroom of payload.bathrooms) {
            await PropertyBathroom.create({
              pro_bath_pro_id: propertyId,
              pro_bath_bathroom_count: bathroom.bathroom_count || 1,
              pro_bath_bathroom_type: bathroom.bathroom_type
            }, { transaction });
          }
          await markStepCompleted(propertyId, step);
          break;

        case LISTING_STEPS.OCCUPANCY:
          await markStepCompleted(propertyId, step);
          break;

        case LISTING_STEPS.PHOTO_LANDING:
        
          await markStepCompleted(propertyId, step);
          break;

        case LISTING_STEPS.TITLE:
          if (!payload?.title) {
            await transaction.rollback();
            return generateErrorResponse('Title is required');
          }
          await property.update({ pro_title: payload.title }, { transaction });
          await markStepCompleted(propertyId, step);
          break;

        case LISTING_STEPS.DESCRIPTION:
          if (!payload?.description) {
            await transaction.rollback();
            return generateErrorResponse('Description is required');
          }
          await property.update({ pro_description: payload.description }, { transaction });
          await markStepCompleted(propertyId, step);
          break;

        case LISTING_STEPS.INSTANT_BOOK:
          await property.update({ 
            pro_instant_book: payload?.instant_book || false 
          }, { transaction });
          await markStepCompleted(propertyId, step);
          break;

        case LISTING_STEPS.PRICE:
          if (!payload?.pricing) {
            await transaction.rollback();
            return generateErrorResponse('Pricing data is required');
          }
          await PropertyPricing.upsert({
            pro_pri_pro_id: propertyId,
            pro_pri_base_price: payload.pricing.base_price,
            pro_pri_currency: payload.pricing.currency || 'USD',
            pro_pri_cleaning_fee: payload.pricing.cleaning_fee || 0,
            pro_pri_service_fee: payload.pricing.service_fee || 0
          }, { transaction });
          await markStepCompleted(propertyId, step);
          break;

        case LISTING_STEPS.PRICE_WEEKEND:
          if (payload?.weekend_pricing) {
            await PropertyWeekendPricing.upsert({
              wknd_pri_pro_id: propertyId,
              enabled: payload.weekend_pricing.enabled || false,
              weekend_price: payload.weekend_pricing.weekend_price
            }, { transaction });
          }
          await markStepCompleted(propertyId, step);
          break;

        case LISTING_STEPS.DISCOUNT:
          if (payload?.discounts) {
            await PropertyDiscount.upsert({
              pro_dis_pro_id: propertyId,
              pro_dis_weekly_discount_percent: payload.discounts.weekly_discount_percent || 0,
              pro_dis_monthly_discount_percent: payload.discounts.monthly_discount_percent || 0,
              pro_dis_early_bird_discount_percent: payload.discounts.early_bird_discount_percent || 0,
              pro_dis_last_minute_discount_percent: payload.discounts.last_minute_discount_percent || 0
            }, { transaction });
          }
          await markStepCompleted(propertyId, step);
          break;

        default:
          await transaction.rollback();
          return generateErrorResponse(`Unknown step: ${step}`);
      }

      // Check if all steps completed
      const allCompleted = await areAllStepsCompleted(propertyId);
      if (allCompleted) {
        await property.update({ pro_status: 'active' }, { transaction });
      }

      await transaction.commit();

      // Get response data
      const completedSteps = await getCompletedSteps(propertyId);
      const nextStep = await getNextStep(propertyId);

      const responseData = {
        pro_id: propertyId,
        completed_steps: completedSteps,
        next_step: nextStep,
        pro_status: allCompleted ? 'active' : 'draft',
        message: allCompleted ? 'Property published successfully!' : 'Step saved successfully'
      };

      const message = allCompleted ? 'Property published successfully!' : 'Step saved successfully';
      return generateResponse(true, message, responseData);
    } catch (error) {
      await transaction.rollback();
      console.error('Error saving listing step:', error);
      return generateErrorResponse(error.message || 'Failed to save listing step');
    }
  }
};

module.exports = saveListingStep;
