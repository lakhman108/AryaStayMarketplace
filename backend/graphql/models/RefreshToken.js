const { Model } = require("sequelize");
const crypto = require("crypto");

module.exports = (sequelize, DataTypes) => {
  class RefreshToken extends Model {
    static associate(models) {
      // RefreshToken belongs to User
      RefreshToken.belongsTo(models.User, {
        foreignKey: 'rt_user_id',
        as: 'user'
      });
    }

    // Generate a secure random token
    static generateToken() {
      return crypto.randomBytes(64).toString('hex');
    }

    // Create refresh token for user
    static async createToken(userId, userAgent = null, ipAddress = null) {
      const token = this.generateToken();
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 30); // 30 days

      return await RefreshToken.create({
        rt_user_id: userId,
        rt_token: token,
        rt_expires_at: expiresAt,
        rt_user_agent: userAgent,
        rt_ip_address: ipAddress
      });
    }

    // Verify and get token
    static async verifyToken(token) {
      const refreshToken = await RefreshToken.findOne({
        where: {
          rt_token: token,
          rt_is_revoked: false
        }
      });

      if (!refreshToken) {
        return { valid: false, message: 'Invalid refresh token' };
      }

      // Check if expired
      if (new Date() > new Date(refreshToken.rt_expires_at)) {
        await refreshToken.update({ rt_is_revoked: true });
        return { valid: false, message: 'Refresh token expired' };
      }

      return { valid: true, refreshToken };
    }

    // Revoke token
    static async revokeToken(token) {
      return await RefreshToken.update(
        { rt_is_revoked: true },
        { where: { rt_token: token } }
      );
    }

    // Revoke all tokens for a user
    static async revokeAllUserTokens(userId) {
      return await RefreshToken.update(
        { rt_is_revoked: true },
        { where: { rt_user_id: userId } }
      );
    }

    // Clean up expired tokens (run periodically)
    static async cleanupExpiredTokens() {
      return await RefreshToken.destroy({
        where: {
          rt_expires_at: {
            [sequelize.Sequelize.Op.lt]: new Date()
          }
        }
      });
    }
  }

  RefreshToken.init(
    {
      rt_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      rt_user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      rt_token: {
        type: DataTypes.STRING(500),
        allowNull: false,
        unique: true
      },
      rt_expires_at: {
        type: DataTypes.DATE,
        allowNull: false
      },
      rt_is_revoked: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      rt_user_agent: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      rt_ip_address: {
        type: DataTypes.STRING(45),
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
      modelName: "RefreshToken",
      tableName: 'refresh_tokens',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  return RefreshToken;
};
