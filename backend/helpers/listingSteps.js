// Airbnb-style listing step definitions
const LISTING_STEPS = {
  // Chapter 1: About Your Place
  CHAPTER_ABOUT_YOUR_PLACE: 'CHAPTER_ABOUT_YOUR_PLACE',
  STRUCTURE: 'STRUCTURE',
  PRIVACY_TYPE: 'PRIVACY_TYPE',
  LOCATION: 'LOCATION',
  FLOOR_PLAN: 'FLOOR_PLAN',
  BATHROOMS: 'BATHROOMS',
  OCCUPANCY: 'OCCUPANCY',
  
  // Chapter 2: Stand Out
  CHAPTER_STAND_OUT: 'CHAPTER_STAND_OUT',
  PHOTO_LANDING: 'PHOTO_LANDING',
  TITLE: 'TITLE',
  DESCRIPTION: 'DESCRIPTION',
  
  // Chapter 3: Finish Setup
  CHAPTER_FINISH_SETUP: 'CHAPTER_FINISH_SETUP',
  INSTANT_BOOK: 'INSTANT_BOOK',
  PRICE: 'PRICE',
  PRICE_WEEKEND: 'PRICE_WEEKEND',
  DISCOUNT: 'DISCOUNT'
};

// Ordered list of steps
const STEP_ORDER = [
  LISTING_STEPS.CHAPTER_ABOUT_YOUR_PLACE,
  LISTING_STEPS.STRUCTURE,
  LISTING_STEPS.PRIVACY_TYPE,
  LISTING_STEPS.LOCATION,
  LISTING_STEPS.FLOOR_PLAN,
  LISTING_STEPS.BATHROOMS,
  LISTING_STEPS.OCCUPANCY,
  LISTING_STEPS.CHAPTER_STAND_OUT,
  LISTING_STEPS.PHOTO_LANDING,
  LISTING_STEPS.TITLE,
  LISTING_STEPS.DESCRIPTION,
  LISTING_STEPS.CHAPTER_FINISH_SETUP,
  LISTING_STEPS.INSTANT_BOOK,
  LISTING_STEPS.PRICE,
  LISTING_STEPS.PRICE_WEEKEND,
  LISTING_STEPS.DISCOUNT
];

// Steps that are chapter markers (no data)
const CHAPTER_STEPS = [
  LISTING_STEPS.CHAPTER_ABOUT_YOUR_PLACE,
  LISTING_STEPS.CHAPTER_STAND_OUT,
  LISTING_STEPS.CHAPTER_FINISH_SETUP
];

// Lazy load model to avoid circular dependency
const getPropertyListingStepModel = () => {
  const { PropertyListingStep } = require('../graphql/models');
  return PropertyListingStep;
};

// Initialize all steps for a new property
const initializePropertySteps = async (propertyId) => {
  const PropertyListingStep = getPropertyListingStepModel();
  
  const steps = STEP_ORDER.map((stepKey, index) => ({
    pls_pro_id: propertyId,
    pls_step_key: stepKey,
    pls_is_completed: false, // All steps start as incomplete
    pls_completed_at: null
  }));

  await PropertyListingStep.bulkCreate(steps);
};

// Mark step as completed
const markStepCompleted = async (propertyId, stepKey) => {
  const PropertyListingStep = getPropertyListingStepModel();
  
  await PropertyListingStep.update(
    {
      pls_is_completed: true,
      pls_completed_at: new Date()
    },
    {
      where: {
        pls_pro_id: propertyId,
        pls_step_key: stepKey
      }
    }
  );
};

// Get next incomplete step
const getNextStep = async (propertyId) => {
  const PropertyListingStep = getPropertyListingStepModel();
  
  const nextStep = await PropertyListingStep.findOne({
    where: {
      pls_pro_id: propertyId,
      pls_is_completed: false
    },
    attributes: ['pls_step_key'], // Only fetch the step key
    order: [['pls_id', 'ASC']]
  });

  return nextStep ? nextStep.pls_step_key : null;
};

// Check if all steps are completed
const areAllStepsCompleted = async (propertyId) => {
  const PropertyListingStep = getPropertyListingStepModel();
  
  // count() doesn't fetch data, only counts rows - already optimized
  const incompleteCount = await PropertyListingStep.count({
    where: {
      pls_pro_id: propertyId,
      pls_is_completed: false
    }
  });

  return incompleteCount === 0;
};

// Get completed steps
const getCompletedSteps = async (propertyId) => {
  const PropertyListingStep = getPropertyListingStepModel();
  
  const steps = await PropertyListingStep.findAll({
    where: {
      pls_pro_id: propertyId,
      pls_is_completed: true
    },
    attributes: ['pls_step_key']
  });

  return steps.map(step => step.pls_step_key);
};

module.exports = {
  LISTING_STEPS,
  STEP_ORDER,
  CHAPTER_STEPS,
  initializePropertySteps,
  markStepCompleted,
  getNextStep,
  areAllStepsCompleted,
  getCompletedSteps
};
