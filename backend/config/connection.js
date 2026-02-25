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
    logging: false, // Disable SQL query logging
    pool: {
      max: 3,         // Reduced from 20 - fewer connections
      min: 1,         // Reduced from 5 - minimal idle connections
      acquire: 30000, // Max time to get connection (30s)
      idle: 5000,     // Reduced from 10s - release faster
      evict: 1000     // Check for idle connections every 1s
    },
    dialectOptions: {
      connectTimeout: 60000, // Connection timeout 60s
      // For production with SSL
      // ssl: process.env.NODE_ENV === 'production' ? {
      //   require: true,
      //   rejectUnauthorized: false
      // } : false
    },
    // Retry failed connections
    retry: {
      max: 3,
      timeout: 3000
    }
  }
);

sequelize
  .authenticate()
  .then(() => console.log("✅ Database Connected Successfully"))
  .catch((err) => console.error("❌ Database Connection Error:", err));

module.exports = sequelize;
