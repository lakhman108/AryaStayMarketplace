const {
  GraphQLObjectType,
  GraphQLString,
  GraphQLInt,
  GraphQLBoolean,
  GraphQLList,
  GraphQLFloat,
  GraphQLNonNull,
  GraphQLEnumType,
  GraphQLInputObjectType
} = require('graphql');

// Property Status Enum
const PropertyStatusEnum = new GraphQLEnumType({
  name: 'PropertyStatus',
  values: {
    DRAFT: { value: 'draft' },
    ACTIVE: { value: 'active' },
    INACTIVE: { value: 'inactive' },
    ARCHIVED: { value: 'archived' }
  }
});

// Listing Step Enum
const ListingStepEnum = new GraphQLEnumType({
  name: 'ListingStep',
  values: {
    CHAPTER_ABOUT_YOUR_PLACE: { value: 'CHAPTER_ABOUT_YOUR_PLACE' },
    STRUCTURE: { value: 'STRUCTURE' },
    PRIVACY_TYPE: { value: 'PRIVACY_TYPE' },
    LOCATION: { value: 'LOCATION' },
    FLOOR_PLAN: { value: 'FLOOR_PLAN' },
    BATHROOMS: { value: 'BATHROOMS' },
    OCCUPANCY: { value: 'OCCUPANCY' },
    CHAPTER_STAND_OUT: { value: 'CHAPTER_STAND_OUT' },
    PHOTO_LANDING: { value: 'PHOTO_LANDING' },
    TITLE: { value: 'TITLE' },
    DESCRIPTION: { value: 'DESCRIPTION' },
    CHAPTER_FINISH_SETUP: { value: 'CHAPTER_FINISH_SETUP' },
    INSTANT_BOOK: { value: 'INSTANT_BOOK' },
    PRICE: { value: 'PRICE' },
    PRICE_WEEKEND: { value: 'PRICE_WEEKEND' },
    DISCOUNT: { value: 'DISCOUNT' }
  }
});

// Property Type
const PropertyType = new GraphQLObjectType({
  name: 'Property',
  fields: () => ({
    pro_id: { type: GraphQLInt },
    pro_hot_id: { type: GraphQLInt },
    pro_structure: { type: GraphQLString },
    pro_privacy_type: { type: GraphQLString },
    pro_title: { type: GraphQLString },
    pro_description: { type: GraphQLString },
    pro_instant_book: { type: GraphQLBoolean },
    pro_status: { type: GraphQLString },
    created_at: { type: GraphQLString },
    updated_at: { type: GraphQLString }
  })
});

// Property Listing Step Type
const PropertyListingStepType = new GraphQLObjectType({
  name: 'PropertyListingStep',
  fields: () => ({
    pls_id: { type: GraphQLInt },
    pls_pro_id: { type: GraphQLInt },
    pls_step_key: { type: GraphQLString },
    pls_is_completed: { type: GraphQLBoolean },
    pls_completed_at: { type: GraphQLString }
  })
});

// Property Draft Response
const PropertyDraftResponseType = new GraphQLObjectType({
  name: 'PropertyDraftResponse',
  fields: () => ({
    pro_id: { type: new GraphQLNonNull(GraphQLInt) },
    pro_status: { type: new GraphQLNonNull(GraphQLString) },
    next_step: { type: GraphQLString },
    message: { type: GraphQLString }
  })
});

// Save Listing Step Response
const SaveListingStepResponseType = new GraphQLObjectType({
  name: 'SaveListingStepResponse',
  fields: () => ({
    pro_id: { type: new GraphQLNonNull(GraphQLInt) },
    completed_steps: { type: new GraphQLList(GraphQLString) },
    next_step: { type: GraphQLString },
    pro_status: { type: GraphQLString },
    message: { type: GraphQLString }
  })
});

// Input Types
const LocationInputType = new GraphQLInputObjectType({
  name: 'LocationInput',
  fields: {
    country: { type: new GraphQLNonNull(GraphQLString) },
    state: { type: GraphQLString },
    city: { type: GraphQLString },
    address_line1: { type: new GraphQLNonNull(GraphQLString) },
    address_line2: { type: GraphQLString },
    postal_code: { type: GraphQLString },
    latitude: { type: GraphQLFloat },
    longitude: { type: GraphQLFloat }
  }
});

const FloorPlanInputType = new GraphQLInputObjectType({
  name: 'FloorPlanInput',
  fields: {
    bedrooms: { type: GraphQLInt },
    beds: { type: GraphQLInt },
    floor_number: { type: GraphQLInt },
    max_guests: { type: GraphQLInt },
    adults: { type: GraphQLInt },
    children: { type: GraphQLInt },
    infants: { type: GraphQLInt }
  }
});

const BathroomInputType = new GraphQLInputObjectType({
  name: 'BathroomInput',
  fields: {
    bathroom_count: { type: GraphQLInt },
    bathroom_type: { type: GraphQLString }
  }
});

const PhotoInputType = new GraphQLInputObjectType({
  name: 'PhotoInput',
  fields: {
    name: { type: new GraphQLNonNull(GraphQLString) },
    caption: { type: GraphQLString },
    is_cover: { type: GraphQLBoolean },
    sort_order: { type: GraphQLInt }
  }
});

const PricingInputType = new GraphQLInputObjectType({
  name: 'PricingInput',
  fields: {
    base_price: { type: new GraphQLNonNull(GraphQLFloat) },
    currency: { type: GraphQLString },
    cleaning_fee: { type: GraphQLFloat },
    service_fee: { type: GraphQLFloat }
  }
});

const WeekendPricingInputType = new GraphQLInputObjectType({
  name: 'WeekendPricingInput',
  fields: {
    enabled: { type: GraphQLBoolean },
    weekend_price: { type: GraphQLFloat }
  }
});

const DiscountInputType = new GraphQLInputObjectType({
  name: 'DiscountInput',
  fields: {
    weekly_discount_percent: { type: GraphQLFloat },
    monthly_discount_percent: { type: GraphQLFloat },
    early_bird_discount_percent: { type: GraphQLFloat },
    last_minute_discount_percent: { type: GraphQLFloat }
  }
});

const ListingStepInputType = new GraphQLInputObjectType({
  name: 'ListingStepInput',
  fields: {
    structure: { type: GraphQLString },
    privacy_type: { type: GraphQLString },
    location: { type: LocationInputType },
    floor_plan: { type: FloorPlanInputType },
    bathrooms: { type: new GraphQLList(BathroomInputType) },
    // photos: { type: new GraphQLList(PhotoInputType) },
    title: { type: GraphQLString },
    description: { type: GraphQLString },
    instant_book: { type: GraphQLBoolean },
    pricing: { type: PricingInputType },
    weekend_pricing: { type: WeekendPricingInputType },
    discounts: { type: DiscountInputType }
  }
});

// Property Data Type (for getAllListingStepData query)
const PropertyDataType = new GraphQLObjectType({
  name: 'PropertyData',
  fields: {
    pro_id: { type: GraphQLInt },
    pro_status: { type: GraphQLString },
    structure: { type: GraphQLString },
    privacy_type: { type: GraphQLString },
    location: {
      type: new GraphQLObjectType({
        name: 'PropertyLocationData',
        fields: {
          country: { type: GraphQLString },
          state: { type: GraphQLString },
          city: { type: GraphQLString },
          address_line1: { type: GraphQLString },
          address_line2: { type: GraphQLString },
          postal_code: { type: GraphQLString },
          latitude: { type: GraphQLFloat },
          longitude: { type: GraphQLFloat },
        },
      }),
    },
    floor_plan: {
      type: new GraphQLObjectType({
        name: 'PropertyFloorPlanData',
        fields: {
          bedrooms: { type: GraphQLInt },
          beds: { type: GraphQLInt },
          floor_number: { type: GraphQLInt },
          max_guests: { type: GraphQLInt },
          adults: { type: GraphQLInt },
          children: { type: GraphQLInt },
          infants: { type: GraphQLInt },
        },
      }),
    },
    bathrooms: {
      type: new GraphQLList(
        new GraphQLObjectType({
          name: 'PropertyBathroomData',
          fields: {
            id: { type: GraphQLInt },
            bathroom_count: { type: GraphQLInt },
            bathroom_type: { type: GraphQLString },
          },
        })
      ),
    },
    photos: {
      type: new GraphQLList(
        new GraphQLObjectType({
          name: 'PropertyPhotoData',
          fields: {
            id: { type: GraphQLInt },
            url: { type: GraphQLString },
            caption: { type: GraphQLString },
            is_primary: { type: GraphQLBoolean },
            order: { type: GraphQLInt },
          },
        })
      ),
    },
    title: { type: GraphQLString },
    description: { type: GraphQLString },
    your_property: { type: GraphQLString },
    guest_access: { type: GraphQLString },
    interaction_guests: { type: GraphQLString },
    other_details: { type: GraphQLString },
    property_type: { type: GraphQLString },
    total_floors: { type: GraphQLInt },
    listing_floor: { type: GraphQLInt },
    year_built: { type: GraphQLInt },
    property_size: { type: GraphQLFloat },
    size_unit: { type: GraphQLString },
    instant_book: { type: GraphQLBoolean },
    pricing: {
      type: new GraphQLObjectType({
        name: 'PropertyPricingData',
        fields: {
          base_price: { type: GraphQLFloat },
          currency: { type: GraphQLString },
          cleaning_fee: { type: GraphQLFloat },
          service_fee: { type: GraphQLFloat },
        },
      }),
    },
    weekend_pricing: {
      type: new GraphQLObjectType({
        name: 'PropertyWeekendPricingData',
        fields: {
          enabled: { type: GraphQLBoolean },
          weekend_price: { type: GraphQLFloat },
        },
      }),
    },
    discounts: {
      type: new GraphQLObjectType({
        name: 'PropertyDiscountData',
        fields: {
          weekly_discount_percent: { type: GraphQLFloat },
          monthly_discount_percent: { type: GraphQLFloat },
          early_bird_discount_percent: { type: GraphQLFloat },
          last_minute_discount_percent: { type: GraphQLFloat },
        },
      }),
    },
  },
});

module.exports = {
  PropertyType,
  PropertyListingStepType,
  PropertyDraftResponseType,
  SaveListingStepResponseType,
  PropertyStatusEnum,
  ListingStepEnum,
  ListingStepInputType,
  LocationInputType,
  FloorPlanInputType,
  BathroomInputType,
  PhotoInputType,
  PricingInputType,
  WeekendPricingInputType,
  DiscountInputType,
  PropertyDataType
};
