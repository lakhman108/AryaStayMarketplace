const express = require('express');
const { createYoga } = require('graphql-yoga');
const compression = require('compression');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const passport = require('./config/passport');
const authRoutes = require('./routes/auth');
const config = require('./config');
const schema = require('./graphql/schema');
const errorHandler = require('./helpers/errorHandler');
const logger = require('./utils/logger');
const cache = require('./utils/cache');
const db = require('./graphql/models');

const app = express();

// Security headers
app.use(helmet({
  contentSecurityPolicy: config.nodeEnv === 'production',
  crossOriginEmbedderPolicy: false
}));

// Compression middleware for responses
app.use(compression());

// Cookie parser middleware
app.use(cookieParser());

// Initialize Passport
app.use(passport.initialize());

// Trust proxy (for production behind load balancer)
app.set('trust proxy', 1);

// Rate limiting for GraphQL endpoint
const graphqlLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: config.nodeEnv === 'production' ? 100 : 1000, // 100 requests per 15min in production
  message: 'Too many requests from this IP, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
  // Skip rate limiting for authenticated users with valid tokens (optional)
  skip: (req) => {
    // You can add logic to skip rate limiting for premium users
    return false;
  }
});

// Rate limiting for auth endpoints (stricter)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5, // Only 5 login attempts per 15 minutes
  message: 'Too many login attempts, please try again later',
  skipSuccessfulRequests: true // Don't count successful logins
});

// Middleware
app.use(express.json({ limit: '10mb' })); // Limit payload size
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// OAuth routes (must be before GraphQL)
app.use('/auth', authLimiter, authRoutes);

// Add explicit CORS headers for Apollo Studio
app.use('/graphql', (req, res, next) => {
  const allowedOrigins = config.nodeEnv === 'production'
    ? ['http://localhost:3000', 'http://localhost:3001']
    : ['http://localhost:3000', 'http://localhost:3001', 'https://studio.apollographql.com', 'https://sandbox.apollo.dev'];
  
  const origin = req.headers.origin;
  if (allowedOrigins.includes(origin) || config.nodeEnv === 'development') {
    res.setHeader('Access-Control-Allow-Origin', origin || '*');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  }
  
  // Handle preflight
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
    return;
  }
  
  next();
});

// Create Yoga instance
const yoga = createYoga({
  schema,
  context: ({ req, res }) => {
    // Attach res to req for cookie helpers
    req.res = res;
    return req;
  },
  graphiql: config.nodeEnv === 'development', // Enable GraphiQL in development only
  cors: {
    origin: config.nodeEnv === 'production' 
      ? ['http://localhost:3000', 'http://localhost:3001'] // Strict in production
      : ['http://localhost:3000', 'http://localhost:3001', 'https://studio.apollographql.com', 'https://sandbox.apollo.dev'], // Allow Apollo Studio in development
    credentials: true, // Allow cookies
    methods: ['GET', 'POST', 'OPTIONS']
  },
  logging: false, // Disable GraphQL Yoga logging
  maskedErrors: config.nodeEnv === 'production', // Mask errors in production
  // Disable introspection in production (prevents schema exploration in Apollo Studio)
  // Set DISABLE_INTROSPECTION=true in .env to disable introspection
  // Comment out or set to false to enable introspection for Apollo Studio
  plugins: process.env.DISABLE_INTROSPECTION === 'true' ? [
    {
      onValidate({ params, setResult }) {
        // Check if this is an introspection query
        const isIntrospectionQuery = params.source?.includes('__schema') || 
                                     params.source?.includes('__type') ||
                                     params.source?.includes('IntrospectionQuery');
        
        if (isIntrospectionQuery) {
          setResult([{
            message: 'GraphQL introspection is disabled. Set DISABLE_INTROSPECTION=false in .env to enable.'
          }]);
        }
      }
    }
  ] : [],
  formatError: (error) => {
    logger.error('GraphQL Error:', error.message);
    return {
      message: error.message,
      locations: error.locations,
      path: error.path
    };
  }
});

// GraphQL endpoint
app.use('/graphql', graphqlLimiter, yoga);

// Health check endpoint
app.get('/health', (req, res) => {
  const allowedOrigins = config.nodeEnv === 'production'
    ? ['http://localhost:3000', 'http://localhost:3001']
    : ['http://localhost:3000', 'http://localhost:3001', 'https://studio.apollographql.com', 'https://sandbox.apollo.dev'];
  
  const origin = req.headers.origin;
  if (allowedOrigins.includes(origin) || config.nodeEnv === 'development') {
    res.setHeader('Access-Control-Allow-Origin', origin || '*');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  }
  
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handler
app.use(errorHandler);

// Database connection and server start
const startServer = async () => {
  try {
    // Initialize Redis cache
    await cache.initRedis();

    // Try to connect to database
    try {
      await db.sequelize.authenticate();
      logger.info('Database connection established successfully');

      // Disable auto-sync in development - use migrations instead
      // To sync manually, set SYNC_DB=true in .env
      if (config.nodeEnv === 'development' && process.env.SYNC_DB === 'true') {
        await db.sequelize.sync({ alter: true });
        logger.info('Database synchronized');
      }
    } catch (dbError) {
      logger.warn('Database connection failed. Server will start without database:', dbError.message);
      logger.warn('Please check your database configuration in .env file');
    }

    app.listen(config.port, () => {
      logger.info(`Server running on port ${config.port}`);
      logger.info(`GraphQL endpoint: http://localhost:${config.port}/graphql`);
      logger.info(`Health check: http://localhost:${config.port}/health`);
      logger.info(`Apollo Studio: https://studio.apollographql.com/sandbox/explorer`);
      logger.info(`Use endpoint: http://localhost:${config.port}/graphql`);
    });
  } catch (error) {
    logger.error('Unable to start server:', error);
    process.exit(1);
  }
};

startServer();

module.exports = app;
