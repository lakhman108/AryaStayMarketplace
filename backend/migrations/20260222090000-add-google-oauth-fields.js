'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('users', 'usr_google_id', {
      type: Sequelize.STRING(255),
      allowNull: true,
      after: 'usr_email'
    });

    await queryInterface.addColumn('users', 'usr_oauth_provider', {
      type: Sequelize.ENUM('local', 'google'),
      allowNull: false,
      defaultValue: 'local',
      after: 'usr_google_id'
    });

    await queryInterface.addColumn('users', 'usr_profile_picture', {
      type: Sequelize.STRING(500),
      allowNull: true,
      after: 'usr_oauth_provider'
    });

    // Add unique constraint directly on column instead of separate index
    await queryInterface.changeColumn('users', 'usr_google_id', {
      type: Sequelize.STRING(255),
      allowNull: true,
      unique: true
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('users', 'usr_profile_picture');
    await queryInterface.removeColumn('users', 'usr_oauth_provider');
    await queryInterface.removeColumn('users', 'usr_google_id');
  }
};
