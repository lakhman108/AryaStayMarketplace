const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class PropertyDiscount extends Model {
    static associate(models) {
      // PropertyDiscount belongs to Property
      PropertyDiscount.belongsTo(models.Property, {
        foreignKey: 'pro_dis_pro_id',
        as: 'property'
      });
    }
  }

  PropertyDiscount.init(
    {
      pro_dis_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      pro_dis_pro_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
      },
      pro_dis_weekly_discount_percent: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 0.00,
        comment: 'Discount percentage for weekly bookings'
      },
      pro_dis_monthly_discount_percent: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 0.00,
        comment: 'Discount percentage for monthly bookings'
      },
      pro_dis_early_bird_discount_percent: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 0.00,
        comment: 'Discount for early bookings'
      },
      pro_dis_last_minute_discount_percent: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 0.00,
        comment: 'Discount for last-minute bookings'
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
      modelName: "PropertyDiscount",
      tableName: 'property_discounts',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  return PropertyDiscount;
};
