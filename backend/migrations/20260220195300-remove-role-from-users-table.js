'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Remove the usr_role column from users table
    await queryInterface.removeColumn('users', 'usr_role');
  },

  down: async (queryInterface, Sequelize) => {
    // Add back the usr_role column if we need to rollback
    await queryInterface.addColumn('users', 'usr_role', {
      type: Sequelize.ENUM('user', 'admin', 'moderator'),
      allowNull: false,
      defaultValue: 'user',
      after: 'usr_postcode'
    });

    // Restore roles from user_roles table
    await queryInterface.sequelize.query(`
      UPDATE users u
      INNER JOIN user_roles ur ON u.usr_id = ur.usr_rol_usr_id
      SET u.usr_role = CASE 
        WHEN ur.usr_rol_type = 1 THEN 'admin'
        ELSE 'user'
      END
    `);
  }
};
