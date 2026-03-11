const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
  GraphQLInt,
  GraphQLFloat,
} = require('graphql');
const { generateResponse, generateErrorResponse } = require('../../../helpers/api.helper');
const { Property, Host, PropertyWeekendPricing, PropertyDiscount } = require('../../models');
const { requireAuth } = require('../../../helpers/auth.helper');

const WeekendPricingType = new GraphQLObjectType({
  name: 'WeekendPricing',
  fields: {
    enabled: { type: GraphQLBoolean },
    weekend_price: { type: GraphQLFloat },
  },
});

const DiscountsType = new GraphQLObjectType({
  name: 'Discounts',
  fields: {
    weekly_discount_percent: { type: GraphQLFloat },
    monthly_discount_percent: { type: GraphQLFloat },
    early_bird_discount_percent: { type: GraphQLFloat },
    last_minute_discount_percent: { type: GraphQLFloat },
  },
});

const PropertyDiscountsDataType = new GraphQLObjectType({
  name: 'PropertyDiscountsData',
  fields: {
    weekend_pricing: { type: WeekendPricingType },
    discounts: { type: DiscountsType },
  },
});

const GetPropertyDiscountsResponseType = new GraphQLObjectType({
  name: 'GetPropertyDiscountsResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: PropertyDiscountsDataType },
  },
});

const getPropertyDiscounts = {
  type: GetPropertyDiscountsResponseType,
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
            model: PropertyWeekendPricing,
            as: 'weekendPricing',
            attributes: ['enabled', 'weekend_price'],
            required: false,
          },
          {
            model: PropertyDiscount,
            as: 'discounts',
            attributes: [
              'pro_dis_weekly_discount_percent',
              'pro_dis_monthly_discount_percent',
              'pro_dis_early_bird_discount_percent',
              'pro_dis_last_minute_discount_percent',
            ],
            required: false,
          },
        ],
      });

      if (!property) {
        return generateErrorResponse('Property not found or unauthorized');
      }

      return generateResponse(true, 'Discounts retrieved successfully', {
        weekend_pricing: property.weekendPricing ? {
          enabled: property.weekendPricing.enabled,
          weekend_price: property.weekendPricing.weekend_price,
        } : null,
        discounts: property.discounts ? {
          weekly_discount_percent: property.discounts.pro_dis_weekly_discount_percent,
          monthly_discount_percent: property.discounts.pro_dis_monthly_discount_percent,
          early_bird_discount_percent: property.discounts.pro_dis_early_bird_discount_percent,
          last_minute_discount_percent: property.discounts.pro_dis_last_minute_discount_percent,
        } : null,
      });
    } catch (error) {
      return generateErrorResponse(error.message || 'Error getting discounts');
    }
  },
};

module.exports = getPropertyDiscounts;
