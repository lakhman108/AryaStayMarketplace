require("dotenv").config();
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT || "mysql",
    port: process.env.DB_PORT || 3306,
    logging: false,
    pool: {
      max: 5,
      min: 0,         // No minimum idle connections
      acquire: 60000, // Increased to 60s
      idle: 10000,
      evict: 1000
    },
    dialectOptions: {
      connectTimeout: 60000,
      // For production with SSL
      // ssl: process.env.NODE_ENV === 'production' ? {
      //   require: true,
      //   rejectUnauthorized: false
      // } : false
    },
    retry: {
      max: 3
    }
  }
);

// Don't authenticate here - let index.js handle it
// This prevents blocking the module load

module.exports = sequelize;
