'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      usr_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      usr_email: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
      },
      usr_password: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      usr_first_name: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      usr_last_name: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      usr_phone_number: {
        type: Sequelize.STRING(15),
        allowNull: true,
      },
      usr_address_line1: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      usr_address_line2: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      usr_city: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },
      usr_postcode: {
        type: Sequelize.STRING(10),
        allowNull: true,
      },
      usr_role: {
        type: Sequelize.ENUM('user', 'admin', 'host'),
        allowNull: false,
        defaultValue: 'user',
      },
      usr_is_active: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      usr_is_enabled: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      usr_last_login: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    // Add indexes
    await queryInterface.addIndex('users', ['usr_email']);
    await queryInterface.addIndex('users',['usr_id']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('users');
  }
};
