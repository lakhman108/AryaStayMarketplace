'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('users', 'usr_email_verified', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      after: 'usr_email'
    });

    await queryInterface.addColumn('users', 'usr_verification_code', {
      type: Sequelize.STRING(6),
      allowNull: true,
      after: 'usr_email_verified'
    });

    await queryInterface.addColumn('users', 'usr_verification_code_expires', {
      type: Sequelize.DATE,
      allowNull: true,
      after: 'usr_verification_code'
    });

    // Add index for faster code lookup
    await queryInterface.addIndex('users', ['usr_verification_code'], {
      name: 'idx_users_verification_code'
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeIndex('users', 'idx_users_verification_code');
    await queryInterface.removeColumn('users', 'usr_verification_code_expires');
    await queryInterface.removeColumn('users', 'usr_verification_code');
    await queryInterface.removeColumn('users', 'usr_email_verified');
  }
};
