'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('property_listing_steps', {
      pls_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      pls_pro_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      pls_step_key: {
        type: Sequelize.STRING(100),
        allowNull: false,
        comment: 'Step identifier (e.g., STRUCTURE, LOCATION, PRICE)'
      },
      pls_is_completed: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      pls_completed_at: {
        type: Sequelize.DATE,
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

    // Unique constraint: one step per property
    await queryInterface.addConstraint('property_listing_steps', {
      fields: ['pls_pro_id', 'pls_step_key'],
      type: 'unique',
      name: 'unique_property_step'
    });

    // Indexes for performance
    await queryInterface.addIndex('property_listing_steps', ['pls_pro_id']);
    await queryInterface.addIndex('property_listing_steps', ['pls_step_key']);
    await queryInterface.addIndex('property_listing_steps', ['pls_is_completed']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('property_listing_steps');
  }
};
