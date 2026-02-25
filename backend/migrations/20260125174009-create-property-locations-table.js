'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('property_locations', {
      proloc_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      proloc_pro_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        unique: true
      },
      proloc_country: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      proloc_state: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      proloc_city: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      proloc_address_line1: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      proloc_address_line2: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      proloc_postal_code: {
        type: Sequelize.STRING(20),
        allowNull: true
      },
      proloc_latitude: {
        type: Sequelize.DECIMAL(10, 8),
        allowNull: true
      },
      proloc_longitude: {
        type: Sequelize.DECIMAL(11, 8),
        allowNull: true
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });

    await queryInterface.addIndex('property_locations', ['proloc_pro_id']);
    await queryInterface.addIndex('property_locations', ['proloc_country']);
    await queryInterface.addIndex('property_locations', ['proloc_city']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('property_locations');
  }
};
