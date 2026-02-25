'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('property_weekend_pricing', {
      wknd_pri_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      wknd_pri_pro_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        unique: true
      },
      enabled: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      weekend_price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Weekend price override'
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

    await queryInterface.addIndex('property_weekend_pricing', ['wknd_pri_pro_id']);
    await queryInterface.addIndex('property_weekend_pricing', ['enabled']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('property_weekend_pricing');
  }
};
