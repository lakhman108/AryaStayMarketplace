const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class PropertyWeekendPricing extends Model {
    static associate(models) {
      // PropertyWeekendPricing belongs to Property
      PropertyWeekendPricing.belongsTo(models.Property, {
        foreignKey: 'wknd_pri_pro_id',
        as: 'property'
      });
    }
  }

  PropertyWeekendPricing.init(
    {
      wknd_pri_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      wknd_pri_pro_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
      },
      enabled: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },
      weekend_price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Weekend price override'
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
      modelName: "PropertyWeekendPricing",
      tableName: 'property_weekend_pricing',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  return PropertyWeekendPricing;
};
