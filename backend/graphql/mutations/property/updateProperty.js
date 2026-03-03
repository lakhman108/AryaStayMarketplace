const { GraphQLNonNull, GraphQLInt, GraphQLString, GraphQLObjectType, GraphQLBoolean, GraphQLFloat } = require('graphql');
const GraphQLJSON = require('../../scalars/JSON');
const { 
  Property, 
  Host, 
  PropertyFloorPlan, 
  PropertyPricing, 
  PropertyWeekendPricing, 
  PropertyDiscount 
} = require('../../models');
const { generateResponse, generateErrorResponse } = require('../../../helpers/api.helper');
const { requireAuth } = require('../../../helpers/auth.helper');

/* ------------------------------------
  Response Type
------------------------------------ */
const UpdatePropertyResponseType = new GraphQLObjectType({
  name: 'UpdatePropertyResponse',
  fields: {
    success: { type: new GraphQLNonNull(GraphQLBoolean) },
    message: { type: GraphQLString }
  }
});

/* ------------------------------------
  MAIN MUTATION
------------------------------------ */
const updateProperty = {
  type: UpdatePropertyResponseType,
  args: {
    propertyId: {
      type: new GraphQLNonNull(GraphQLInt),
      description: 'Property ID to update'
    },
    title: {
      type: GraphQLString,
      description: 'Property title'
    },
    description: {
      type: GraphQLString,
      description: 'Property description'
    },
    yourProperty: {
      type: GraphQLString,
      description: 'Description about your property'
    },
    guestAccess: {
      type: GraphQLString,
      description: 'Guest access information'
    },
    interactionGuests: {
      type: GraphQLString,
      description: 'Interaction with guests details'
    },
    otherDetails: {
      type: GraphQLString,
      description: 'Other details to note'
    },
    propertyType: {
      type: GraphQLString,
      description: 'Type of property (e.g., Apartment, House, Villa)'
    },
    totalFloors: {
      type: GraphQLInt,
      description: 'Total number of floors in the building'
    },
    listingFloor: {
      type: GraphQLInt,
      description: 'Which floor is the listing on'
    },
    yearBuilt: {
      type: GraphQLInt,
      description: 'Year the property was built'
    },
    propertySize: {
      type: GraphQLFloat,
      description: 'Size of the property'
    },
    sizeUnit: {
      type: GraphQLString,
      description: 'Unit of measurement (sqft, sqm)'
    },
    additionalData: {
      type: GraphQLJSON,
      description: 'Additional flexible data stored as JSON (includes pets, quiet_hours, etc.)'
    },
    petsAllowed: {
      type: GraphQLBoolean,
      description: 'Are pets allowed in the property'
    },
    numberOfPets: {
      type: GraphQLInt,
      description: 'Maximum number of pets allowed (only if petsAllowed is true)'
    },
    quietHoursEnabled: {
      type: GraphQLBoolean,
      description: 'Are quiet hours enforced'
    },
    quietHoursStart: {
      type: GraphQLString,
      description: 'Quiet hours start time (e.g., "11:00 PM")'
    },
    quietHoursEnd: {
      type: GraphQLString,
      description: 'Quiet hours end time (e.g., "7:00 AM")'
    },
    eventsAllowed: {
      type: GraphQLBoolean,
      description: 'Are events allowed in the property'
    },
    smokingAllowed: {
      type: GraphQLBoolean,
      description: 'Is smoking, vaping, e-cigarettes allowed'
    },
    commercialPhotographyAllowed: {
      type: GraphQLBoolean,
      description: 'Is commercial photography and filming allowed'
    },
    maxGuest: {
      type: GraphQLInt,
      description: 'Property allowed max guests'
    },
    nightPrice: {
      type: GraphQLFloat,
      description: 'Base price per night'
    },
    weekendPrice: {
      type: GraphQLFloat,
      description: 'Weekend price per night'
    },
    weekendPriceEnabled: {
      type: GraphQLBoolean,
      description: 'Enable weekend pricing'
    },
    weeklyDiscount: {
      type: GraphQLFloat,
      description: 'Weekly discount percentage (0-100)'
    },
    monthlyDiscount: {
      type: GraphQLFloat,
      description: 'Monthly discount percentage (0-100)'
    }
  },
  async resolve(_parent, { 
    propertyId, 
    title, 
    description,
    yourProperty,
    guestAccess,
    interactionGuests,
    otherDetails,
    propertyType,
    totalFloors,
    listingFloor,
    yearBuilt,
    propertySize,
    sizeUnit,
    additionalData,
    petsAllowed,
    numberOfPets,
    quietHoursEnabled,
    quietHoursStart,
    quietHoursEnd,
    eventsAllowed,
    smokingAllowed,
    commercialPhotographyAllowed,
    maxGuest,
    nightPrice,
    weekendPrice,
    weekendPriceEnabled,
    weeklyDiscount,
    monthlyDiscount
  }, { req }) {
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
        Verify property exists and belongs to user
      ---------------------------- */
      const property = await Property.findOne({
        where: { pro_id: propertyId },
        attributes: ['pro_id', 'pro_hot_id']
      });

      if (!property) {
        return generateErrorResponse('Property not found');
      }

      // Verify ownership
      const host = await Host.findOne({
        where: { 
          hot_id: property.pro_hot_id,
          hot_user_id: user.usr_id
        },
        attributes: ['hot_id']
      });

      if (!host) {
        return generateErrorResponse('Unauthorized');
      }

      /* ---------------------------
        Build update object for Property table
      ---------------------------- */
      const updateData = {};
      
      if (title !== undefined) {
        updateData.pro_title = title;
      }
      
      if (description !== undefined) {
        updateData.pro_description = description;
      }

      if (yourProperty !== undefined) {
        updateData.pro_your_property = yourProperty;
      }

      if (guestAccess !== undefined) {
        updateData.pro_guest_access = guestAccess;
      }

      if (interactionGuests !== undefined) {
        updateData.pro_interaction_guests = interactionGuests;
      }

      if (otherDetails !== undefined) {
        updateData.pro_other_details = otherDetails;
      }

      if (propertyType !== undefined) {
        updateData.pro_property_type = propertyType;
      }

      if (totalFloors !== undefined) {
        updateData.pro_total_floors = totalFloors;
      }

      if (listingFloor !== undefined) {
        updateData.pro_listing_floor = listingFloor;
      }

      if (yearBuilt !== undefined) {
        updateData.pro_year_built = yearBuilt;
      }

      if (propertySize !== undefined) {
        updateData.pro_property_size = propertySize;
      }

      if (sizeUnit !== undefined) {
        updateData.pro_size_unit = sizeUnit;
      }

      /* ---------------------------
        Handle additional data (pets, quiet_hours, house rules, etc.)
        Build nested structure and merge with existing data
      ---------------------------- */
      if (additionalData !== undefined || 
          petsAllowed !== undefined || 
          numberOfPets !== undefined ||
          quietHoursEnabled !== undefined ||
          quietHoursStart !== undefined ||
          quietHoursEnd !== undefined ||
          eventsAllowed !== undefined ||
          smokingAllowed !== undefined ||
          commercialPhotographyAllowed !== undefined) {
        
        // Get existing additional data
        let existingData = property.pro_additional_data || {};
        
        // Merge additionalData if provided
        if (additionalData !== undefined) {
          existingData = { ...existingData, ...additionalData };
        }

        // Handle pets data
        if (petsAllowed !== undefined || numberOfPets !== undefined) {
          if (!existingData.pets) {
            existingData.pets = {};
          }
          
          if (petsAllowed !== undefined) {
            existingData.pets.allowed = petsAllowed;
          }
          
          if (numberOfPets !== undefined && existingData.pets.allowed !== false) {
            existingData.pets.number_of_pets = numberOfPets;
          }
          
          // Remove number_of_pets if pets not allowed
          if (existingData.pets.allowed === false) {
            delete existingData.pets.number_of_pets;
          }
        }

        // Handle quiet_hours data
        if (quietHoursEnabled !== undefined || 
            quietHoursStart !== undefined || 
            quietHoursEnd !== undefined) {
          
          if (!existingData.quiet_hours) {
            existingData.quiet_hours = {};
          }
          
          if (quietHoursEnabled !== undefined) {
            existingData.quiet_hours.enabled = quietHoursEnabled;
          }
          
          if (quietHoursStart !== undefined && existingData.quiet_hours.enabled !== false) {
            existingData.quiet_hours.start_time = quietHoursStart;
          }
          
          if (quietHoursEnd !== undefined && existingData.quiet_hours.enabled !== false) {
            existingData.quiet_hours.end_time = quietHoursEnd;
          }
          
          // Remove time fields if quiet hours not enabled
          if (existingData.quiet_hours.enabled === false) {
            delete existingData.quiet_hours.start_time;
            delete existingData.quiet_hours.end_time;
          }
        }

        // Handle simple boolean house rules
        if (eventsAllowed !== undefined) {
          existingData.eventsAllowed = eventsAllowed;
        }
        
        if (smokingAllowed !== undefined) {
          existingData.smokingAllowed = smokingAllowed;
        }
        
        if (commercialPhotographyAllowed !== undefined) {
          existingData.commercialPhotographyAllowed = commercialPhotographyAllowed;
        }

        updateData.pro_additional_data = existingData;
      }

      /* ---------------------------
        Update max guests in PropertyFloorPlan
      ---------------------------- */
      if (maxGuest !== undefined) {
        const floorPlan = await PropertyFloorPlan.findOne({
          where: { pro_flop_pro_id: propertyId }
        });

        if (floorPlan) {
          await floorPlan.update({ pro_flop_max_guests: maxGuest });
        } else {
          return generateErrorResponse('Floor plan not found for this property');
        }
      }

      /* ---------------------------
        Update night price in PropertyPricing
      ---------------------------- */
      if (nightPrice !== undefined) {
        const pricing = await PropertyPricing.findOne({
          where: { pro_pri_pro_id: propertyId }
        });

        if (pricing) {
          await pricing.update({ pro_pri_base_price: nightPrice });
        } else {
          // Create pricing if doesn't exist
          await PropertyPricing.create({
            pro_pri_pro_id: propertyId,
            pro_pri_base_price: nightPrice,
            pro_pri_currency: 'USD'
          });
        }
      }

      /* ---------------------------
        Update weekend pricing
      ---------------------------- */
      if (weekendPrice !== undefined || weekendPriceEnabled !== undefined) {
        const weekendPricing = await PropertyWeekendPricing.findOne({
          where: { wknd_pri_pro_id: propertyId }
        });

        const weekendUpdateData = {};
        if (weekendPrice !== undefined) {
          weekendUpdateData.weekend_price = weekendPrice;
        }
        if (weekendPriceEnabled !== undefined) {
          weekendUpdateData.enabled = weekendPriceEnabled;
        }

        if (weekendPricing) {
          await weekendPricing.update(weekendUpdateData);
        } else {
          // Create weekend pricing if doesn't exist
          await PropertyWeekendPricing.create({
            wknd_pri_pro_id: propertyId,
            enabled: weekendPriceEnabled || false,
            weekend_price: weekendPrice || null
          });
        }
      }

      /* ---------------------------
        Update discounts
      ---------------------------- */
      if (weeklyDiscount !== undefined || monthlyDiscount !== undefined) {
        const discount = await PropertyDiscount.findOne({
          where: { pro_dis_pro_id: propertyId }
        });

        const discountUpdateData = {};
        if (weeklyDiscount !== undefined) {
          discountUpdateData.pro_dis_weekly_discount_percent = weeklyDiscount;
        }
        if (monthlyDiscount !== undefined) {
          discountUpdateData.pro_dis_monthly_discount_percent = monthlyDiscount;
        }

        if (discount) {
          await discount.update(discountUpdateData);
        } else {
          // Create discount if doesn't exist
          await PropertyDiscount.create({
            pro_dis_pro_id: propertyId,
            pro_dis_weekly_discount_percent: weeklyDiscount || 0,
            pro_dis_monthly_discount_percent: monthlyDiscount || 0
          });
        }
      }

      /* ---------------------------
        Update property basic fields
      ---------------------------- */
      if (Object.keys(updateData).length > 0) {
        await property.update(updateData);
      }

      return generateResponse(true, 'Property updated successfully');
    } catch (error) {
      console.error('Error updating property:', error);
      return generateErrorResponse(error.message || 'Failed to update property');
    }
  }
};

module.exports = updateProperty;
