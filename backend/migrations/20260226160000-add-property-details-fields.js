'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('properties', 'pro_your_property', {
      type: Sequelize.TEXT,
      allowNull: true,
      comment: 'Description about your property',
      after: 'pro_description'
    });

    await queryInterface.addColumn('properties', 'pro_guest_access', {
      type: Sequelize.TEXT,
      allowNull: true,
      comment: 'Guest access information',
      after: 'pro_your_property'
    });

    await queryInterface.addColumn('properties', 'pro_interaction_guests', {
      type: Sequelize.TEXT,
      allowNull: true,
      comment: 'Interaction with guests details',
      after: 'pro_guest_access'
    });

    await queryInterface.addColumn('properties', 'pro_other_details', {
      type: Sequelize.TEXT,
      allowNull: true,
      comment: 'Other details to note',
      after: 'pro_interaction_guests'
    });

    await queryInterface.addColumn('properties', 'pro_property_type', {
      type: Sequelize.STRING(100),
      allowNull: true,
      comment: 'Type of property (e.g., Apartment, House, Villa)',
      after: 'pro_other_details'
    });

    await queryInterface.addColumn('properties', 'pro_total_floors', {
      type: Sequelize.INTEGER,
      allowNull: true,
      comment: 'Total number of floors in the building',
      after: 'pro_property_type'
    });

    await queryInterface.addColumn('properties', 'pro_listing_floor', {
      type: Sequelize.INTEGER,
      allowNull: true,
      comment: 'Which floor is the listing on',
      after: 'pro_total_floors'
    });

    await queryInterface.addColumn('properties', 'pro_year_built', {
      type: Sequelize.INTEGER,
      allowNull: true,
      comment: 'Year the property was built',
      after: 'pro_listing_floor'
    });

    await queryInterface.addColumn('properties', 'pro_property_size', {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Size of the property',
      after: 'pro_year_built'
    });

    await queryInterface.addColumn('properties', 'pro_size_unit', {
      type: Sequelize.STRING(20),
      allowNull: true,
      defaultValue: 'sqft',
      comment: 'Unit of measurement (sqft, sqm)',
      after: 'pro_property_size'
    });

    await queryInterface.addColumn('properties', 'pro_additional_data', {
      type: Sequelize.JSON,
      allowNull: true,
      comment: 'Additional flexible data stored as JSON',
      after: 'pro_size_unit'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('properties', 'pro_your_property');
    await queryInterface.removeColumn('properties', 'pro_guest_access');
    await queryInterface.removeColumn('properties', 'pro_interaction_guests');
    await queryInterface.removeColumn('properties', 'pro_other_details');
    await queryInterface.removeColumn('properties', 'pro_property_type');
    await queryInterface.removeColumn('properties', 'pro_total_floors');
    await queryInterface.removeColumn('properties', 'pro_listing_floor');
    await queryInterface.removeColumn('properties', 'pro_year_built');
    await queryInterface.removeColumn('properties', 'pro_property_size');
    await queryInterface.removeColumn('properties', 'pro_size_unit');
    await queryInterface.removeColumn('properties', 'pro_additional_data');
  }
};
