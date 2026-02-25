const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class PropertyBathroom extends Model {
    static associate(models) {
      // PropertyBathroom belongs to Property
      PropertyBathroom.belongsTo(models.Property, {
        foreignKey: 'pro_bath_pro_id',
        as: 'property'
      });
    }
  }

  PropertyBathroom.init(
    {
      pro_bath_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      pro_bath_pro_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      pro_bath_bathroom_count: {
        type: DataTypes.INTEGER,
        defaultValue: 1
      },
      pro_bath_bathroom_type: {
        type: DataTypes.STRING(50),
        allowNull: true,
        comment: 'e.g., Private, Shared, Half-bath'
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
      modelName: "PropertyBathroom",
      tableName: 'property_bathrooms',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  return PropertyBathroom;
};
