'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('property_floor_plans', {
      pro_flop_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      pro_flop_pro_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      pro_flop_bedrooms: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      pro_flop_beds: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      pro_flop_floor_number: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      pro_flop_max_guests: {
        type: Sequelize.INTEGER,
        defaultValue: 1
      },
      pro_flop_adults: {
        type: Sequelize.INTEGER,
        defaultValue: 1
      },
      pro_flop_children: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      pro_flop_infants: {
        type: Sequelize.INTEGER,
        defaultValue: 0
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

    await queryInterface.addIndex('property_floor_plans', ['pro_flop_pro_id']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('property_floor_plans');
  }
};
