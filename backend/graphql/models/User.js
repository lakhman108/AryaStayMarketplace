const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // User has one Host
      User.hasOne(models.Host, {
        foreignKey: 'hot_user_id',
        as: 'host'
      });

      // User has many UserRoles
      User.hasMany(models.UserRole, {
        foreignKey: 'usr_rol_usr_id',
        as: 'roles'
      });

      // User has many RefreshTokens
      User.hasMany(models.RefreshToken, {
        foreignKey: 'rt_user_id',
        as: 'refreshTokens'
      });
    }

    // Instance method to compare password
    async comparePassword(password) {
      const bcrypt = require("bcrypt");
      return await bcrypt.compare(password, this.usr_password);
    }

    // Generate verification code (6 digits)
    generateVerificationCode() {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      this.usr_verification_code = code;
      this.usr_verification_code_expires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
      return code;
    }

    // Check if verification code is valid
    isVerificationCodeValid() {
      if (!this.usr_verification_code || !this.usr_verification_code_expires) {
        return false;
      }
      return new Date() < new Date(this.usr_verification_code_expires);
    }

    // Override toJSON to exclude password and sensitive fields
    toJSON() {
      const values = { ...this.get() };
      delete values.usr_password;
      delete values.usr_verification_code;
      return values;
    }
  }

  User.init(
    {
      usr_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      usr_email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      usr_google_id: {
        type: DataTypes.STRING(255),
        allowNull: true,
        unique: true,
      },
      usr_oauth_provider: {
        type: DataTypes.ENUM('local', 'google'),
        allowNull: false,
        defaultValue: 'local',
      },
      usr_profile_picture: {
        type: DataTypes.STRING(500),
        allowNull: true,
      },
      usr_email_verified: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      usr_verification_code: {
        type: DataTypes.STRING(6),
        allowNull: true,
      },
      usr_verification_code_expires: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      usr_password: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      usr_first_name: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      usr_last_name: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      usr_phone_number: {
        type: DataTypes.STRING(15),
        allowNull: true,
      },
      usr_address_line1: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      usr_address_line2: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      usr_city: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      usr_postcode: {
        type: DataTypes.STRING(10),
        allowNull: true,
      },
      usr_is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      usr_is_enabled: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      usr_last_login: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      modelName: "User",
      tableName: "users",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      hooks: {
        beforeCreate: async (user) => {
          if (user.usr_password) {
            const bcrypt = require("bcrypt");
            user.usr_password = await bcrypt.hash(user.usr_password, 10);
          }
        },
        beforeUpdate: async (user) => {
          if (user.changed("usr_password")) {
            const bcrypt = require("bcrypt");
            user.usr_password = await bcrypt.hash(user.usr_password, 10);
          }
        },
      },
    }
  );

  return User;
};
