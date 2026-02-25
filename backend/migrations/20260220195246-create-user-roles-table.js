'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('user_roles', {
      usr_rol_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      usr_rol_usr_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      usr_rol_type: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
        comment: '0: user, 1: admin, 2: host'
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

    // Add index for faster lookups
    await queryInterface.addIndex('user_roles', ['usr_rol_usr_id'], {
      name: 'idx_user_roles_user_id'
    });

    await queryInterface.addIndex('user_roles', ['usr_rol_type'], {
      name: 'idx_user_roles_type'
    });

    // Add unique constraint to prevent duplicate role assignments
    await queryInterface.addIndex('user_roles', ['usr_rol_usr_id', 'usr_rol_type'], {
      name: 'idx_user_roles_user_type_unique',
      unique: true
    });

    // Migrate existing user roles to new table
    await queryInterface.sequelize.query(`
      INSERT INTO user_roles (usr_rol_usr_id, usr_rol_type, created_at, updated_at)
      SELECT 
        usr_id,
        CASE 
          WHEN usr_role = 'admin' THEN 1
          WHEN usr_role = 'moderator' THEN 1
          ELSE 0
        END as role_type,
        created_at,
        updated_at
      FROM users
    `);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('user_roles');
  }
};
