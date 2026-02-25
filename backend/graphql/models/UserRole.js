const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class UserRole extends Model {
    static associate(models) {
      // UserRole belongs to User
      UserRole.belongsTo(models.User, {
        foreignKey: 'usr_rol_usr_id',
        as: 'user'
      });
    }

    // Helper method to check if user has specific role
    static async hasRole(userId, roleType) {
      const role = await UserRole.findOne({
        where: {
          usr_rol_usr_id: userId,
          usr_rol_type: roleType
        }
      });
      return !!role;
    }

    // Helper method to get all roles for a user
    static async getUserRoles(userId) {
      const roles = await UserRole.findAll({
        where: { usr_rol_usr_id: userId },
        attributes: ['usr_rol_type']
      });
      return roles.map(r => r.usr_rol_type);
    }

    // Helper method to check if user is admin
    static async isAdmin(userId) {
      return await UserRole.hasRole(userId, 1);
    }

    // Helper method to check if user is host
    static async isHost(userId) {
      return await UserRole.hasRole(userId, 2);
    }
  }

  UserRole.init(
    {
      usr_rol_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      usr_rol_usr_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      usr_rol_type: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        comment: '0: user, 1: admin, 2: host',
        validate: {
          isIn: [[0, 1, 2]]
        }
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
      modelName: "UserRole",
      tableName: 'user_roles',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  return UserRole;
};
