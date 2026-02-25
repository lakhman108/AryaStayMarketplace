'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('property_discounts', {
      pro_dis_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      pro_dis_pro_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        unique: true
      },
      pro_dis_weekly_discount_percent: {
        type: Sequelize.DECIMAL(5, 2),
        defaultValue: 0.00,
        comment: 'Discount percentage for weekly bookings'
      },
      pro_dis_monthly_discount_percent: {
        type: Sequelize.DECIMAL(5, 2),
        defaultValue: 0.00,
        comment: 'Discount percentage for monthly bookings'
      },
      pro_dis_early_bird_discount_percent: {
        type: Sequelize.DECIMAL(5, 2),
        defaultValue: 0.00,
        comment: 'Discount for early bookings'
      },
      pro_dis_last_minute_discount_percent: {
        type: Sequelize.DECIMAL(5, 2),
        defaultValue: 0.00,
        comment: 'Discount for last-minute bookings'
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

    await queryInterface.addIndex('property_discounts', ['pro_dis_pro_id']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('property_discounts');
  }
};
