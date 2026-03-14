const { GraphQLSchema, GraphQLObjectType } = require('graphql');

// Import User Queries
const getAllUsers = require('./queries/user/getAllUsers');
const getUserById = require('./queries/user/getUserById');
const getMe = require('./queries/user/getMe');
const checkEmail = require('./queries/user/checkEmail');

// Import Property Queries
const getPropertyProgress = require('./queries/property/getPropertyProgress');
const getPropertyImages = require('./queries/property/getPropertyImages');
const getUserPropertyListings = require('./queries/property/getUserPropertyListings');
const getPropertySpaceDetails = require('./queries/property/getPropertySpaceDetails');
const getPropertyLocation = require('./queries/property/getPropertyLocation');
const getPropertyPricing = require('./queries/property/getPropertyPricing');
const getPropertyHouseRules = require('./queries/property/getPropertyHouseRules');
const getIncompleteProperties = require('./queries/property/getIncompleteProperties');
// const getAllListingStepData = require('./queries/property/getAllListingStepData'); // Removed - using individual APIs
const getPropertyBasics = require('./queries/property/getPropertyBasics');
const getPropertyFloorPlan = require('./queries/property/getPropertyFloorPlan');
const getPropertyBathrooms = require('./queries/property/getPropertyBathrooms');
const getPropertyDescription = require('./queries/property/getPropertyDescription');
const getPropertyInstantBook = require('./queries/property/getPropertyInstantBook');
const getPropertyDiscounts = require('./queries/property/getPropertyDiscounts');

// Import User Mutations
const register = require('./mutations/user/register');
const login = require('./mutations/user/login');
const logout = require('./mutations/user/logout');
const refreshToken = require('./mutations/user/refreshToken');
const verifyEmail = require('./mutations/user/verifyEmail');
const resendVerification = require('./mutations/user/resendVerification');
const googleAuth = require('./mutations/googleAuth');
const setPassword = require('./mutations/user/setPassword');
const updateUser = require('./mutations/user/updateUser');
const toggleUserStatus = require('./mutations/user/toggleUserStatus');
const deleteUser = require('./mutations/user/deleteUser');

// Import Property Mutations
const createPropertyDraft = require('./mutations/property/createPropertyDraft');
const saveListingStep = require('./mutations/property/saveListingStep');
const uploadPropertyImage = require('./mutations/property/uploadPropertyImage');
const deletePropertyImage = require('./mutations/property/deletePropertyImage');
const updateProperty = require('./mutations/property/updateProperty');

/* ------------------------------------
  Root Query
------------------------------------ */
const RootQuery = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    getAllUsers,
    getUserById,
    getMe,
    checkEmail,
    getPropertyProgress,
    getPropertyImages,
    getUserPropertyListings,
    getIncompleteProperties,
    getPropertyBasics,
    getPropertyFloorPlan,
    getPropertyBathrooms,
    getPropertyDescription,
    getPropertyInstantBook,
    getPropertyDiscounts,
    getPropertySpaceDetails,
    getPropertyLocation,
    getPropertyPricing,
    getPropertyHouseRules
  }
});

/* ------------------------------------
  Root Mutation
------------------------------------ */
const RootMutation = new GraphQLObjectType({
  name: 'RootMutationType',
  fields: {
    register,
    login,
    logout,
    refreshToken,
    verifyEmail,
    resendVerification,
    googleAuth,
    setPassword,
    updateUser,
    toggleUserStatus,
    deleteUser,
    createPropertyDraft,
    saveListingStep,
    uploadPropertyImage,
    deletePropertyImage,
    updateProperty
  }
});

module.exports = new GraphQLSchema({
  query: RootQuery,
  mutation: RootMutation
});
