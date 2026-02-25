'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Remove old token fields if they exist
    try {
      await queryInterface.removeIndex('users', 'idx_users_verification_token');
    } catch (e) {
      console.log('Index idx_users_verification_token does not exist, skipping');
    }
    
    try {
      await queryInterface.removeColumn('users', 'usr_verification_token');
    } catch (e) {
      console.log('Column usr_verification_token does not exist, skipping');
    }
    
    try {
      await queryInterface.removeColumn('users', 'usr_verification_token_expires');
    } catch (e) {
      console.log('Column usr_verification_token_expires does not exist, skipping');
    }

    // Add new code fields
    try {
      await queryInterface.addColumn('users', 'usr_verification_code', {
        type: Sequelize.STRING(6),
        allowNull: true,
        after: 'usr_email_verified'
      });
    } catch (e) {
      console.log('Column usr_verification_code already exists, skipping');
    }

    try {
      await queryInterface.addColumn('users', 'usr_verification_code_expires', {
        type: Sequelize.DATE,
        allowNull: true,
        after: 'usr_verification_code'
      });
    } catch (e) {
      console.log('Column usr_verification_code_expires already exists, skipping');
    }

    // Add index for code
    try {
      await queryInterface.addIndex('users', ['usr_verification_code'], {
        name: 'idx_users_verification_code'
      });
    } catch (e) {
      console.log('Index idx_users_verification_code already exists, skipping');
    }
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeIndex('users', 'idx_users_verification_code');
    await queryInterface.removeColumn('users', 'usr_verification_code_expires');
    await queryInterface.removeColumn('users', 'usr_verification_code');
  }
};
