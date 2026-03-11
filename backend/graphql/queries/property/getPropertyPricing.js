const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
  GraphQLInt,
  GraphQLFloat,
} = require('graphql');
const {
  generateResponse,
  generateErrorResponse,
} = require('../../../helpers/api.helper');
const { requireAuth } = require('../../../helpers/auth.helper');
const {
  Property,
  PropertyPricing,
  PropertyWeekendPricing,
  PropertyDiscount,
  Host
} = require('../../models');

/* ------------------------------------
  Pricing Type
------------------------------------ */
const PricingDataType = new GraphQLObjectType({
  name: 'PropertyPricingResponseData',
  fields: {
    base_price: { type: GraphQLFloat },
    currency: { type: GraphQLString },
    cleaning_fee: { type: GraphQLFloat },
    service_fee: { type: GraphQLFloat },
    weekend_pricing_enabled: { type: GraphQLBoolean },
    weekend_price: { type: GraphQLFloat },
    weekly_discount_percent: { type: GraphQLFloat },
    monthly_discount_percent: { type: GraphQLFloat },
  },
});

/* ------------------------------------
  Response Type
------------------------------------ */
const GetPropertyPricingResponseType = new GraphQLObjectType({
  name: 'GetPropertyPricingResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: PricingDataType },
  },
});

/* ------------------------------------
  MAIN QUERY
------------------------------------ */
const getPropertyPricing = {
  type: GetPropertyPricingResponseType,
  args: {
    propertyId: {
      type: new GraphQLNonNull(GraphQLInt),
      description: 'Property ID'
    }
  },
  async resolve(_parent, { propertyId }, req) {
    try {
      /* ---------------------------
        Auth Check
      ---------------------------- */
      const authCheck = await requireAuth(req);
      if (!authCheck.success) {
        return generateErrorResponse(authCheck.message);
      }

      const user = authCheck.user;

      /* ---------------------------
        Find the host record for this user
      ---------------------------- */
      const host = await Host.findOne({
        where: { hot_user_id: user.usr_id },
        attributes: ['hot_id']
      });

      if (!host) {
        return generateErrorResponse('User is not a host');
      }

      /* ---------------------------
        Verify property belongs to user
      ---------------------------- */
      const property = await Property.findOne({
        where: { 
          pro_id: propertyId,
          pro_hot_id: host.hot_id 
        },
        attributes: ['pro_id']
      });

      if (!property) {
        return generateErrorResponse('Property not found or unauthorized');
      }

      /* ---------------------------
        Fetch pricing data in parallel
      ---------------------------- */
      const [pricing, weekendPricing, discounts] = await Promise.all([
        PropertyPricing.findOne({
          where: { pro_pri_pro_id: propertyId },
          attributes: ['pro_pri_base_price', 'pro_pri_currency', 'pro_pri_cleaning_fee', 'pro_pri_service_fee']
        }),
        PropertyWeekendPricing.findOne({
          where: { wknd_pri_pro_id: propertyId },
          attributes: ['enabled', 'weekend_price']
        }),
        PropertyDiscount.findOne({
          where: { pro_dis_pro_id: propertyId },
          attributes: ['pro_dis_weekly_discount_percent', 'pro_dis_monthly_discount_percent']
        })
      ]);

      /* ---------------------------
        Build response data
      ---------------------------- */
      const responseData = {
        base_price: pricing ? parseFloat(pricing.pro_pri_base_price) : null,
        currency: pricing ? pricing.pro_pri_currency : null,
        cleaning_fee: pricing ? parseFloat(pricing.pro_pri_cleaning_fee) : null,
        service_fee: pricing ? parseFloat(pricing.pro_pri_service_fee) : null,
        weekend_pricing_enabled: weekendPricing ? weekendPricing.enabled : false,
        weekend_price: weekendPricing && weekendPricing.weekend_price ? parseFloat(weekendPricing.weekend_price) : null,
        weekly_discount_percent: discounts ? parseFloat(discounts.pro_dis_weekly_discount_percent) : null,
        monthly_discount_percent: discounts ? parseFloat(discounts.pro_dis_monthly_discount_percent) : null
      };

      return generateResponse(
        true,
        'Property pricing retrieved successfully',
        responseData
      );
    } catch (error) {
      console.error('Error getting property pricing:', error);
      return generateErrorResponse(error.message || 'Failed to get property pricing');
    }
  },
};

module.exports = getPropertyPricing;
