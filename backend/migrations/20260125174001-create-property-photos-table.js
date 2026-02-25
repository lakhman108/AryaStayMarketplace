'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('property_photos', {
      pro_pho_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      pro_pho_pro_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      pro_pho_name: {
        type: Sequelize.STRING(255),
        allowNull: false,
        comment: 'File name or URL'
      },
      pro_pho_caption: {
        type: Sequelize.STRING(500),
        allowNull: true
      },
      pro_pho_is_cover: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      pro_pho_sort_order: {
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

    await queryInterface.addIndex('property_photos', ['pro_pho_pro_id']);
    await queryInterface.addIndex('property_photos', ['pro_pho_is_cover']);
    await queryInterface.addIndex('property_photos', ['pro_pho_sort_order']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('property_photos');
  }
};
