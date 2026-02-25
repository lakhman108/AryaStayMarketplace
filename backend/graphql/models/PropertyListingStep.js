const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class PropertyListingStep extends Model {
    static associate(models) {
      // PropertyListingStep belongs to Property
      PropertyListingStep.belongsTo(models.Property, {
        foreignKey: 'pls_pro_id',
        as: 'property'
      });
    }
  }

  PropertyListingStep.init(
    {
      pls_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      pls_pro_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      pls_step_key: {
        type: DataTypes.STRING(100),
        allowNull: false,
        comment: 'Step identifier (e.g., STRUCTURE, LOCATION, PRICE)'
      },
      pls_is_completed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },
      pls_completed_at: {
        type: DataTypes.DATE,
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
      modelName: "PropertyListingStep",
      tableName: 'property_listing_steps',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          unique: true,
          fields: ['pls_pro_id', 'pls_step_key'],
          name: 'unique_property_step'
        }
      ]
    }
  );

  return PropertyListingStep;
};
