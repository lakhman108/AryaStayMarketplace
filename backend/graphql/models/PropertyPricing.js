const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class PropertyPricing extends Model {
    static associate(models) {
      // PropertyPricing belongs to Property
      PropertyPricing.belongsTo(models.Property, {
        foreignKey: 'pro_pri_pro_id',
        as: 'property'
      });
    }
  }

  PropertyPricing.init(
    {
      pro_pri_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      pro_pri_pro_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
      },
      pro_pri_base_price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.00
      },
      pro_pri_currency: {
        type: DataTypes.STRING(3),
        defaultValue: 'USD',
        comment: 'ISO 4217 currency code'
      },
      pro_pri_cleaning_fee: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0.00
      },
      pro_pri_service_fee: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0.00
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
      modelName: "PropertyPricing",
      tableName: 'property_pricing',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  return PropertyPricing;
};
