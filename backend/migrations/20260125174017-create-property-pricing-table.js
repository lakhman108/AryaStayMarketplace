'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('property_pricing', {
      pro_pri_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      pro_pri_pro_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        unique: true
      },
      pro_pri_base_price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.00
      },
      pro_pri_currency: {
        type: Sequelize.STRING(3),
        defaultValue: 'USD',
        comment: 'ISO 4217 currency code'
      },
      pro_pri_cleaning_fee: {
        type: Sequelize.DECIMAL(10, 2),
        defaultValue: 0.00
      },
      pro_pri_service_fee: {
        type: Sequelize.DECIMAL(10, 2),
        defaultValue: 0.00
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

    await queryInterface.addIndex('property_pricing', ['pro_pri_pro_id']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('property_pricing');
  }
};
