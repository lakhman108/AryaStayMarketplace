const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class PropertyLocation extends Model {
    static associate(models) {
      // PropertyLocation belongs to Property
      PropertyLocation.belongsTo(models.Property, {
        foreignKey: 'proloc_pro_id',
        as: 'property'
      });
    }
  }

  PropertyLocation.init(
    {
      proloc_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      proloc_pro_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
      },
      proloc_country: {
        type: DataTypes.STRING(100),
        allowNull: false
      },
      proloc_state: {
        type: DataTypes.STRING(100),
        allowNull: true
      },
      proloc_city: {
        type: DataTypes.STRING(100),
        allowNull: true
      },
      proloc_address_line1: {
        type: DataTypes.STRING(255),
        allowNull: false
      },
      proloc_address_line2: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      proloc_postal_code: {
        type: DataTypes.STRING(20),
        allowNull: true
      },
      proloc_latitude: {
        type: DataTypes.DECIMAL(10, 8),
        allowNull: true
      },
      proloc_longitude: {
        type: DataTypes.DECIMAL(11, 8),
        allowNull: true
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
      modelName: "PropertyLocation",
      tableName: 'property_locations',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  return PropertyLocation;
};
