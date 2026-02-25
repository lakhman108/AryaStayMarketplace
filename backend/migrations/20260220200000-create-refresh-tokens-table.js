'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('refresh_tokens', {
      rt_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      rt_user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      rt_token: {
        type: Sequelize.STRING(500),
        allowNull: false,
        unique: true
      },
      rt_expires_at: {
        type: Sequelize.DATE,
        allowNull: false
      },
      rt_is_revoked: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      rt_user_agent: {
        type: Sequelize.STRING(255),
        allowNull: true,
        comment: 'Browser/device info'
      },
      rt_ip_address: {
        type: Sequelize.STRING(45),
        allowNull: true,
        comment: 'IP address when token was created'
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      }
    });

    // Add indexes for performance
    await queryInterface.addIndex('refresh_tokens', ['rt_user_id'], {
      name: 'idx_refresh_tokens_user_id'
    });

    await queryInterface.addIndex('refresh_tokens', ['rt_token'], {
      name: 'idx_refresh_tokens_token',
      unique: true
    });

    await queryInterface.addIndex('refresh_tokens', ['rt_expires_at'], {
      name: 'idx_refresh_tokens_expires_at'
    });

    await queryInterface.addIndex('refresh_tokens', ['rt_is_revoked'], {
      name: 'idx_refresh_tokens_is_revoked'
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('refresh_tokens');
  }
};
