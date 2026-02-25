const Sequelize = require("sequelize");
const sequelize = require("../../config/connection");

// Import all models
const User = require("./User")(sequelize, Sequelize.DataTypes);
const UserRole = require("./UserRole")(sequelize, Sequelize.DataTypes);
const RefreshToken = require("./RefreshToken")(sequelize, Sequelize.DataTypes);
const Host = require("./Host")(sequelize, Sequelize.DataTypes);
const Property = require("./Property")(sequelize, Sequelize.DataTypes);
const PropertyLocation = require("./PropertyLocation")(sequelize, Sequelize.DataTypes);
const PropertyFloorPlan = require("./PropertyFloorPlan")(sequelize, Sequelize.DataTypes);
const PropertyBathroom = require("./PropertyBathroom")(sequelize, Sequelize.DataTypes);
const PropertyPhoto = require("./PropertyPhoto")(sequelize, Sequelize.DataTypes);
const PropertyPricing = require("./PropertyPricing")(sequelize, Sequelize.DataTypes);
const PropertyWeekendPricing = require("./PropertyWeekendPricing")(sequelize, Sequelize.DataTypes);
const PropertyDiscount = require("./PropertyDiscount")(sequelize, Sequelize.DataTypes);
const PropertyListingStep = require("./PropertyListingStep")(sequelize, Sequelize.DataTypes);

// Create db object with all models
const db = {
  User,
  UserRole,
  RefreshToken,
  Host,
  Property,
  PropertyLocation,
  PropertyFloorPlan,
  PropertyBathroom,
  PropertyPhoto,
  PropertyPricing,
  PropertyWeekendPricing,
  PropertyDiscount,
  PropertyListingStep,
  sequelize,
  Sequelize
};

// Setup associations by calling associate method on each model
User.associate(db);
UserRole.associate(db);
RefreshToken.associate(db);
Host.associate(db);
Property.associate(db);
PropertyLocation.associate(db);
PropertyFloorPlan.associate(db);
PropertyBathroom.associate(db);
PropertyPhoto.associate(db);
PropertyPricing.associate(db);
PropertyWeekendPricing.associate(db);
PropertyDiscount.associate(db);
PropertyListingStep.associate(db);

module.exports = db;
