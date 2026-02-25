'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('property_bathrooms', {
      pro_bath_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      pro_bath_pro_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      pro_bath_bathroom_count: {
        type: Sequelize.INTEGER,
        defaultValue: 1
      },
      pro_bath_bathroom_type: {
        type: Sequelize.STRING(50),
        allowNull: true,
        comment: 'e.g., Private, Shared, Half-bath'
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

    await queryInterface.addIndex('property_bathrooms', ['pro_bath_pro_id']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('property_bathrooms');
  }
};
