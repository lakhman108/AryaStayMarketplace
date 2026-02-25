'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('properties', {
      pro_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      pro_hot_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      pro_structure: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: 'e.g., Entire place, Private room, Shared room'
      },
      pro_privacy_type: {
        type: Sequelize.STRING(50),
        allowNull: true,
        comment: 'e.g., Private, Shared'
      },
      pro_title: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      pro_description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      pro_instant_book: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      pro_status: {
        type: Sequelize.ENUM('draft', 'active', 'inactive', 'archived'),
        defaultValue: 'draft'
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

    await queryInterface.addIndex('properties', ['pro_hot_id']);
    await queryInterface.addIndex('properties', ['pro_status']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('properties');
  }
};
