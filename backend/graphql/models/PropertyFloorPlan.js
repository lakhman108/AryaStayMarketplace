const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class PropertyFloorPlan extends Model {
    static associate(models) {
      // PropertyFloorPlan belongs to Property
      PropertyFloorPlan.belongsTo(models.Property, {
        foreignKey: 'pro_flop_pro_id',
        as: 'property'
      });
    }
  }

  PropertyFloorPlan.init(
    {
      pro_flop_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      pro_flop_pro_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      pro_flop_bedrooms: {
        type: DataTypes.INTEGER,
        defaultValue: 0
      },
      pro_flop_beds: {
        type: DataTypes.INTEGER,
        defaultValue: 0
      },
      pro_flop_floor_number: {
        type: DataTypes.INTEGER,
        allowNull: true
      },
      pro_flop_max_guests: {
        type: DataTypes.INTEGER,
        defaultValue: 1
      },
      pro_flop_adults: {
        type: DataTypes.INTEGER,
        defaultValue: 1
      },
      pro_flop_children: {
        type: DataTypes.INTEGER,
        defaultValue: 0
      },
      pro_flop_infants: {
        type: DataTypes.INTEGER,
        defaultValue: 0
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
      modelName: "PropertyFloorPlan",
      tableName: 'property_floor_plans',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  return PropertyFloorPlan;
};
