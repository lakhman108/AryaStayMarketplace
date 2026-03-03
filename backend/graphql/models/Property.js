const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Property extends Model {
    static associate(models) {
      // Property belongs to Host
      Property.belongsTo(models.Host, {
        foreignKey: 'pro_hot_id',
        as: 'host'
      });

      // Property has one Location
      Property.hasOne(models.PropertyLocation, {
        foreignKey: 'proloc_pro_id',
        as: 'location'
      });

      // Property has many Floor Plans
      Property.hasMany(models.PropertyFloorPlan, {
        foreignKey: 'pro_flop_pro_id',
        as: 'floorPlans'
      });

      // Property has many Bathrooms
      Property.hasMany(models.PropertyBathroom, {
        foreignKey: 'pro_bath_pro_id',
        as: 'bathrooms'
      });

      // Property has many Photos
      Property.hasMany(models.PropertyPhoto, {
        foreignKey: 'pro_pho_pro_id',
        as: 'photos'
      });

      // Property has one Pricing
      Property.hasOne(models.PropertyPricing, {
        foreignKey: 'pro_pri_pro_id',
        as: 'pricing'
      });

      // Property has one Weekend Pricing
      Property.hasOne(models.PropertyWeekendPricing, {
        foreignKey: 'wknd_pri_pro_id',
        as: 'weekendPricing'
      });

      // Property has one Discounts
      Property.hasOne(models.PropertyDiscount, {
        foreignKey: 'pro_dis_pro_id',
        as: 'discounts'
      });

      // Property has many Listing Steps
      Property.hasMany(models.PropertyListingStep, {
        foreignKey: 'pls_pro_id',
        as: 'listingSteps'
      });
    }
  }

  Property.init(
    {
      pro_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      pro_hot_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      pro_structure: {
        type: DataTypes.STRING(100),
        allowNull: true,
        comment: 'e.g., Entire place, Private room, Shared room'
      },
      pro_privacy_type: {
        type: DataTypes.STRING(50),
        allowNull: true,
        comment: 'e.g., Private, Shared'
      },
      pro_title: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      pro_description: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      pro_your_property: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Description about your property'
      },
      pro_guest_access: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Guest access information'
      },
      pro_interaction_guests: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Interaction with guests details'
      },
      pro_other_details: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Other details to note'
      },
      pro_property_type: {
        type: DataTypes.STRING(100),
        allowNull: true,
        comment: 'Type of property (e.g., Apartment, House, Villa)'
      },
      pro_total_floors: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Total number of floors in the building'
      },
      pro_listing_floor: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Which floor is the listing on'
      },
      pro_year_built: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Year the property was built'
      },
      pro_property_size: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Size of the property'
      },
      pro_size_unit: {
        type: DataTypes.STRING(20),
        allowNull: true,
        defaultValue: 'sqft',
        comment: 'Unit of measurement (sqft, sqm)'
      },
      pro_additional_data: {
        type: DataTypes.JSON,
        allowNull: true,
        comment: 'Additional flexible data stored as JSON'
      },
      pro_instant_book: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },
      pro_status: {
        type: DataTypes.ENUM('draft', 'active', 'inactive', 'archived'),
        defaultValue: 'draft'
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
      }
    },
    {
      sequelize,
      modelName: "Property",
      tableName: 'properties',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  return Property;
};
