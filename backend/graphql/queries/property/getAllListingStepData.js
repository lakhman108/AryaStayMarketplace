const {
  GraphQLObjectType,
  GraphQLNonNull,
  GraphQLBoolean,
  GraphQLString,
  GraphQLInt,
} = require('graphql');
const {
  generateResponse,
  generateErrorResponse,
} = require('../../../helpers/api.helper');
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
} = require('../../models');
const { requireAuth } = require('../../../helpers/auth.helper');
const { PropertyDataType } = require('../../types/propertyTypes');

/* ------------------------------------
  Response Type
------------------------------------ */
const GetAllListingStepDataResponseType = new GraphQLObjectType({
  name: 'GetAllListingStepDataResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString },
    data: { type: PropertyDataType },
  },
});

/* ------------------------------------
  MAIN QUERY
------------------------------------ */
const getAllListingStepData = {
  type: GetAllListingStepDataResponseType,
  args: {
    propertyId: { type: new GraphQLNonNull(GraphQLInt) },
  },
  async resolve(_parent, { propertyId }, req) {
    try {
      /* ---------------------------
        Check authentication
      ---------------------------- */
      const authCheck = await requireAuth(req);
      if (!authCheck.success) {
        return generateErrorResponse(authCheck.message);
      }

      const user = authCheck.user;

      /* ---------------------------
        Fetch property with all related data in one query
      ---------------------------- */
      const property = await Property.findOne({
        where: { pro_id: propertyId },
        attributes: [
          'pro_id',
          'pro_structure',
          'pro_privacy_type',
          'pro_title',
          'pro_description',
          'pro_your_property',
          'pro_guest_access',
          'pro_interaction_guests',
          'pro_other_details',
          'pro_property_type',
          'pro_total_floors',
          'pro_listing_floor',
          'pro_year_built',
          'pro_property_size',
          'pro_size_unit',
          'pro_instant_book',
          'pro_status',
        ],
        include: [
          {
            model: Host,
            as: 'host',
            where: { hot_user_id: user.usr_id },
            attributes: ['hot_id'],
          },
          {
            model: PropertyLocation,
            as: 'location',
            attributes: [
              'proloc_country',
              'proloc_state',
              'proloc_city',
              'proloc_address_line1',
              'proloc_address_line2',
              'proloc_postal_code',
              'proloc_latitude',
              'proloc_longitude',
            ],
            required: false,
          },
          {
            model: PropertyFloorPlan,
            as: 'floorPlans',
            attributes: [
              'pro_flop_id',
              'pro_flop_bedrooms',
              'pro_flop_beds',
              'pro_flop_floor_number',
              'pro_flop_max_guests',
              'pro_flop_adults',
              'pro_flop_children',
              'pro_flop_infants',
            ],
            required: false,
          },
          {
            model: PropertyBathroom,
            as: 'bathrooms',
            attributes: [
              'pro_bath_id',
              'pro_bath_bathroom_count',
              'pro_bath_bathroom_type',
            ],
            required: false,
          },
          {
            model: PropertyPhoto,
            as: 'photos',
            attributes: [
              'pro_pho_id',
              'pro_pho_url',
              'pro_pho_caption',
              'pro_pho_is_primary',
              'pro_pho_order',
            ],
            required: false,
            order: [['pro_pho_order', 'ASC']],
          },
          {
            model: PropertyPricing,
            as: 'pricing',
            attributes: [
              'pro_pri_base_price',
              'pro_pri_currency',
              'pro_pri_cleaning_fee',
              'pro_pri_service_fee',
            ],
            required: false,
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

      /* ---------------------------
        Format response
      ---------------------------- */
      const formattedData = {
        pro_id: property.pro_id,
        pro_status: property.pro_status,
        
        // Structure & Privacy
        structure: property.pro_structure,
        privacy_type: property.pro_privacy_type,
        
        // Location
        location: property.location ? {
          country: property.location.proloc_country,
          state: property.location.proloc_state,
          city: property.location.proloc_city,
          address_line1: property.location.proloc_address_line1,
          address_line2: property.location.proloc_address_line2,
          postal_code: property.location.proloc_postal_code,
          latitude: property.location.proloc_latitude,
          longitude: property.location.proloc_longitude,
        } : null,
        
        // Floor Plan
        floor_plan: property.floorPlans && property.floorPlans.length > 0 ? {
          bedrooms: property.floorPlans[0].pro_flop_bedrooms,
          beds: property.floorPlans[0].pro_flop_beds,
          floor_number: property.floorPlans[0].pro_flop_floor_number,
          max_guests: property.floorPlans[0].pro_flop_max_guests,
          adults: property.floorPlans[0].pro_flop_adults,
          children: property.floorPlans[0].pro_flop_children,
          infants: property.floorPlans[0].pro_flop_infants,
        } : null,
        
        // Bathrooms
        bathrooms: property.bathrooms ? property.bathrooms.map(b => ({
          id: b.pro_bath_id,
          bathroom_count: b.pro_bath_bathroom_count,
          bathroom_type: b.pro_bath_bathroom_type,
        })) : [],
        
        // Photos
        photos: property.photos ? property.photos.map(p => ({
          id: p.pro_pho_id,
          url: p.pro_pho_url,
          caption: p.pro_pho_caption,
          is_primary: p.pro_pho_is_primary,
          order: p.pro_pho_order,
        })) : [],
        
        // Title & Description
        title: property.pro_title,
        description: property.pro_description,
        your_property: property.pro_your_property,
        guest_access: property.pro_guest_access,
        interaction_guests: property.pro_interaction_guests,
        other_details: property.pro_other_details,
        
        // Property Details
        property_type: property.pro_property_type,
        total_floors: property.pro_total_floors,
        listing_floor: property.pro_listing_floor,
        year_built: property.pro_year_built,
        property_size: property.pro_property_size,
        size_unit: property.pro_size_unit,
        
        // Instant Book
        instant_book: property.pro_instant_book,
        
        // Pricing
        pricing: property.pricing ? {
          base_price: property.pricing.pro_pri_base_price,
          currency: property.pricing.pro_pri_currency,
          cleaning_fee: property.pricing.pro_pri_cleaning_fee,
          service_fee: property.pricing.pro_pri_service_fee,
        } : null,
        
        // Weekend Pricing
        weekend_pricing: property.weekendPricing ? {
          enabled: property.weekendPricing.enabled,
          weekend_price: property.weekendPricing.weekend_price,
        } : null,
        
        // Discounts
        discounts: property.discounts ? {
          weekly_discount_percent: property.discounts.pro_dis_weekly_discount_percent,
          monthly_discount_percent: property.discounts.pro_dis_monthly_discount_percent,
          early_bird_discount_percent: property.discounts.pro_dis_early_bird_discount_percent,
          last_minute_discount_percent: property.discounts.pro_dis_last_minute_discount_percent,
        } : null,
      };

      return generateResponse(
        true,
        'Property data retrieved successfully',
        formattedData
      );
    } catch (error) {
      console.error('Error getting property data:', error);
      return generateErrorResponse(error.message || 'Error getting property data');
    }
  },
};

module.exports = getAllListingStepData;
