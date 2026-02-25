'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Users table indexes
    await queryInterface.addIndex('users', ['usr_email'], {
      name: 'idx_users_email',
      unique: true
    });
    
    await queryInterface.addIndex('users', ['usr_role'], {
      name: 'idx_users_role'
    });
    
    await queryInterface.addIndex('users', ['usr_is_enabled', 'usr_is_active'], {
      name: 'idx_users_status'
    });

    // Hosts table indexes
    await queryInterface.addIndex('hosts', ['hot_user_id'], {
      name: 'idx_hosts_user_id'
    });

    // Properties table indexes
    await queryInterface.addIndex('properties', ['pro_hot_id'], {
      name: 'idx_properties_host_id'
    });
    
    await queryInterface.addIndex('properties', ['pro_status'], {
      name: 'idx_properties_status'
    });
    
    await queryInterface.addIndex('properties', ['pro_hot_id', 'pro_status'], {
      name: 'idx_properties_host_status'
    });

    // Property locations indexes
    await queryInterface.addIndex('property_locations', ['proloc_pro_id'], {
      name: 'idx_property_locations_property_id',
      unique: true
    });
    
    await queryInterface.addIndex('property_locations', ['proloc_city', 'proloc_state'], {
      name: 'idx_property_locations_city_state'
    });

    // Property floor plans indexes
    await queryInterface.addIndex('property_floor_plans', ['pro_flop_pro_id'], {
      name: 'idx_property_floor_plans_property_id'
    });

    // Property bathrooms indexes
    await queryInterface.addIndex('property_bathrooms', ['pro_bath_pro_id'], {
      name: 'idx_property_bathrooms_property_id'
    });

    // Property photos indexes
    await queryInterface.addIndex('property_photos', ['pro_pho_pro_id'], {
      name: 'idx_property_photos_property_id'
    });
    
    await queryInterface.addIndex('property_photos', ['pro_pho_is_cover'], {
      name: 'idx_property_photos_is_cover'
    });

    // Property pricing indexes
    await queryInterface.addIndex('property_pricing', ['pro_pri_pro_id'], {
      name: 'idx_property_pricing_property_id',
      unique: true
    });

    // Property weekend pricing indexes
    await queryInterface.addIndex('property_weekend_pricing', ['wknd_pri_pro_id'], {
      name: 'idx_property_weekend_pricing_property_id',
      unique: true
    });

    // Property discounts indexes
    await queryInterface.addIndex('property_discounts', ['pro_dis_pro_id'], {
      name: 'idx_property_discounts_property_id',
      unique: true
    });

    // Property listing steps indexes
    await queryInterface.addIndex('property_listing_steps', ['pls_pro_id'], {
      name: 'idx_property_listing_steps_property_id'
    });
    
    await queryInterface.addIndex('property_listing_steps', ['pls_pro_id', 'pls_is_completed'], {
      name: 'idx_property_listing_steps_property_completed'
    });

    // Created_at indexes for sorting
    await queryInterface.addIndex('users', ['created_at'], {
      name: 'idx_users_created_at'
    });
    
    await queryInterface.addIndex('properties', ['created_at'], {
      name: 'idx_properties_created_at'
    });
  },

  down: async (queryInterface, Sequelize) => {
    // Remove all indexes
    await queryInterface.removeIndex('users', 'idx_users_email');
    await queryInterface.removeIndex('users', 'idx_users_role');
    await queryInterface.removeIndex('users', 'idx_users_status');
    await queryInterface.removeIndex('users', 'idx_users_created_at');
    
    await queryInterface.removeIndex('hosts', 'idx_hosts_user_id');
    
    await queryInterface.removeIndex('properties', 'idx_properties_host_id');
    await queryInterface.removeIndex('properties', 'idx_properties_status');
    await queryInterface.removeIndex('properties', 'idx_properties_host_status');
    await queryInterface.removeIndex('properties', 'idx_properties_created_at');
    
    await queryInterface.removeIndex('property_locations', 'idx_property_locations_property_id');
    await queryInterface.removeIndex('property_locations', 'idx_property_locations_city_state');
    
    await queryInterface.removeIndex('property_floor_plans', 'idx_property_floor_plans_property_id');
    await queryInterface.removeIndex('property_bathrooms', 'idx_property_bathrooms_property_id');
    
    await queryInterface.removeIndex('property_photos', 'idx_property_photos_property_id');
    await queryInterface.removeIndex('property_photos', 'idx_property_photos_is_cover');
    
    await queryInterface.removeIndex('property_pricing', 'idx_property_pricing_property_id');
    await queryInterface.removeIndex('property_weekend_pricing', 'idx_property_weekend_pricing_property_id');
    await queryInterface.removeIndex('property_discounts', 'idx_property_discounts_property_id');
    
    await queryInterface.removeIndex('property_listing_steps', 'idx_property_listing_steps_property_id');
    await queryInterface.removeIndex('property_listing_steps', 'idx_property_listing_steps_property_completed');
  }
};
