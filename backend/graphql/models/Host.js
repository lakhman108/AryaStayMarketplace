const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Host extends Model {
    static associate(models) {
      // Host belongs to User
      Host.belongsTo(models.User, {
        foreignKey: 'hot_user_id',
        as: 'user'
      });

      // Host has many Properties
      Host.hasMany(models.Property, {
        foreignKey: 'pro_hot_id',
        as: 'properties'
      });
    }
  }

  Host.init(
    {
      hot_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      hot_user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      hot_about: {
        type: DataTypes.TEXT,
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
      modelName: "Host",
      tableName: 'hosts',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  return Host;
};
