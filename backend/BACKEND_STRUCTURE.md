# Backend Structure Documentation

## Overview
This is a **Node.js + GraphQL + Sequelize ORM** backend architecture designed for scalable and maintainable applications. The structure follows a modular pattern with clear separation of concerns.

---

## Tech Stack

- **Runtime**: Node.js
- **API Layer**: GraphQL (graphql, graphql-http)
- **Web Framework**: Express.js
- **ORM**: Sequelize
- **Database**: MySQL (configurable for PostgreSQL, SQLite, etc.)
- **Authentication**: JWT (jsonwebtoken + bcryptjs)
- **Environment**: dotenv

---

## Project Structure

```
project-root/
├── config/                      # Configuration files
│   ├── connection.js           # Database connection setup
│   ├── database.js             # Sequelize CLI config
│   └── index.js                # Centralized app config
│
├── graphql/                     # GraphQL layer
│   ├── models/                 # Sequelize models
│   │   ├── index.js           # Model aggregator & associations
│   │   ├── User.js            # User model
│   │   ├── Host.js            # Host model
│   │   └── ...                # Other models
│   │
│   ├── queries/                # GraphQL queries
│   │   ├── getAllUsers.js     # Query: Get all users
│   │   ├── getUserById.js     # Query: Get user by ID
│   │   ├── getMe.js           # Query: Get current user
│   │   └── ...                # Other queries
│   │
│   ├── mutations/              # GraphQL mutations
│   │   ├── register.js        # Mutation: User registration
│   │   ├── login.js           # Mutation: User login
│   │   ├── updateUser.js      # Mutation: Update user
│   │   └── ...                # Other mutations
│   │
│   ├── types/                  # GraphQL custom types
│   │   └── propertyTypes.js   # Property-related types
│   │
│   └── schema.js               # GraphQL schema definition
│
├── helpers/                     # Helper functions
│   ├── auth.helper.js          # Authentication helpers
│   ├── authMiddleware.js       # JWT middleware
│   ├── api.helper.js           # API response helpers
│   ├── errorHandler.js         # Global error handler
│   ├── validators.js           # Input validators
│   └── listingSteps.js         # Business logic helpers
│
├── utils/                       # Utility functions
│   ├── jwt.js                  # JWT utilities
│   ├── logger.js               # Logging utility
│   └── response.js             # Response formatters
│
├── migrations/                  # Database migrations
│   ├── 20260123165327-create-users-table.js
│   └── ...                     # Other migrations
│
├── public/                      # Static files
│   └── .gitkeep
│
├── .env                         # Environment variables
├── .env.example                 # Environment template
├── .gitignore                   # Git ignore rules
├── .sequelizerc                 # Sequelize CLI config
├── index.js                     # Application entry point
├── package.json                 # Dependencies & scripts
└── README.md                    # Project documentation
```

---

## Core Concepts

### 1. Entry Point (`index.js`)

The main application file that:
- Initializes Express server
- Sets up middleware (CORS, JSON parsing)
- Configures GraphQL endpoint
- Handles database connection
- Starts the server

```javascript
const express = require('express');
const { createHandler } = require('graphql-http/lib/use/express');
const schema = require('./graphql/schema');

app.all('/graphql', async (req, res) => {
  const handler = createHandler({
    schema,
    context: { req },
    graphiql: true
  });
  return handler(req, res);
});
```

---

### 2. Configuration (`config/`)

#### `config/index.js`
Centralized configuration using environment variables:
```javascript
module.exports = {
  port: process.env.PORT || 4000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  },
  database: {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    dialect: process.env.DB_DIALECT
  }
};
```

#### `config/connection.js`
Sequelize database connection instance

#### `config/database.js`
Sequelize CLI configuration for migrations

---

### 3. GraphQL Layer (`graphql/`)

#### Schema (`graphql/schema.js`)
Defines the GraphQL schema with queries and mutations:

```javascript
const RootQuery = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    getAllUsers,
    getUserById,
    getMe,
    // ... other queries
  }
});

const RootMutation = new GraphQLObjectType({
  name: 'RootMutationType',
  fields: {
    register,
    login,
    updateUser,
    // ... other mutations
  }
});
```

#### Queries (`graphql/queries/`)
Each query is a separate file with:
- GraphQL type definition
- Arguments definition
- Resolver function

**Example Structure:**
```javascript
const queryName = {
  type: ResponseType,
  args: {
    id: { type: new GraphQLNonNull(GraphQLInt) }
  },
  resolve: async (parent, args, context) => {
    // Authentication check
    const authCheck = await requireAuth(context.req);
    if (!authCheck.success) {
      return generateErrorResponse(authCheck.message);
    }

    // Business logic
    const data = await Model.findOne({
      where: { id: args.id },
      attributes: ['field1', 'field2'] // Fetch only needed fields
    });

    return generateResponse(true, 'Success', data);
  }
};
```

#### Mutations (`graphql/mutations/`)
Similar structure to queries but for data modifications:
- Create, Update, Delete operations
- Transaction support for complex operations
- Input validation

**Example Structure:**
```javascript
const mutationName = {
  type: ResponseType,
  args: {
    input: { type: InputType }
  },
  resolve: async (parent, args, context) => {
    const transaction = await sequelize.transaction();
    
    try {
      // Authentication
      const authCheck = await requireAuth(context.req);
      if (!authCheck.success) {
        await transaction.rollback();
        return generateErrorResponse(authCheck.message);
      }

      // Business logic with transaction
      const result = await Model.create(args.input, { transaction });
      
      await transaction.commit();
      return generateResponse(true, 'Created successfully', result);
    } catch (error) {
      await transaction.rollback();
      return generateErrorResponse(error.message);
    }
  }
};
```

#### Types (`graphql/types/`)
Custom GraphQL types, enums, and input types:
```javascript
const CustomType = new GraphQLObjectType({
  name: 'CustomType',
  fields: {
    id: { type: GraphQLInt },
    name: { type: GraphQLString }
  }
});

const CustomEnum = new GraphQLEnumType({
  name: 'CustomEnum',
  values: {
    VALUE1: { value: 'value1' },
    VALUE2: { value: 'value2' }
  }
});
```

---

### 4. Models (`graphql/models/`)

#### Model Structure
Each model file exports a Sequelize model:

```javascript
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class ModelName extends Model {
    static associate(models) {
      // Define associations
      ModelName.belongsTo(models.OtherModel, {
        foreignKey: 'foreign_key',
        as: 'alias'
      });
    }
  }

  ModelName.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      field_name: {
        type: DataTypes.STRING(255),
        allowNull: false
      }
    },
    {
      sequelize,
      modelName: "ModelName",
      tableName: 'table_name',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  return ModelName;
};
```

#### Model Index (`graphql/models/index.js`)
- Imports all models
- Sets up associations
- Exports unified db object

```javascript
const db = {
  User,
  Host,
  Property,
  // ... other models
  sequelize,
  Sequelize
};

// Setup associations
User.associate(db);
Host.associate(db);
// ... other associations

module.exports = db;
```

---

### 5. Helpers (`helpers/`)

#### Authentication (`auth.helper.js`)
```javascript
const requireAuth = async (req) => {
  const user = await getAuthUser(req);
  if (!user) {
    return { success: false, message: 'Authentication required' };
  }
  return { success: true, user };
};

const requireRole = async (req, requiredRoleLevel, resource) => {
  // Check auth + role permissions
};
```

#### API Helpers (`api.helper.js`)
```javascript
const generateResponse = (success, message, data) => ({
  success,
  message,
  data
});

const generateErrorResponse = (message, errors = null) => ({
  success: false,
  message,
  ...(errors && { errors })
});
```

#### Validators (`validators.js`)
Input validation functions for email, password, etc.

#### Business Logic (`listingSteps.js`)
Domain-specific helper functions:
```javascript
const initializePropertySteps = async (propertyId) => {
  // Initialize steps for new property
};

const markStepCompleted = async (propertyId, stepKey) => {
  // Mark step as completed
};
```

---

### 6. Utilities (`utils/`)

#### JWT (`jwt.js`)
Token generation and verification

#### Logger (`logger.js`)
Centralized logging utility

#### Response (`response.js`)
Response formatting utilities

---

### 7. Migrations (`migrations/`)

Sequelize migration files for database schema changes:

```javascript
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('table_name', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      // ... other fields
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('table_name');
  }
};
```

---

## Key Patterns & Best Practices

### 1. Database Query Optimization
**Always fetch only needed fields:**
```javascript
// ❌ Bad - Fetches all fields
const user = await User.findOne({ where: { id: userId } });

// ✅ Good - Fetches only needed fields
const user = await User.findOne({
  where: { id: userId },
  attributes: ['id', 'name', 'email']
});
```

### 2. Authentication Pattern
```javascript
// In every protected resolver:
const authCheck = await requireAuth(context.req);
if (!authCheck.success) {
  return generateErrorResponse(authCheck.message);
}
const user = authCheck.user;
```

### 3. Transaction Pattern
```javascript
const transaction = await sequelize.transaction();
try {
  // Multiple database operations
  await Model1.create(data1, { transaction });
  await Model2.update(data2, { where: { id }, transaction });
  
  await transaction.commit();
  return success();
} catch (error) {
  await transaction.rollback();
  return error();
}
```

### 4. Response Pattern
```javascript
// Success
return generateResponse(true, 'Operation successful', data);

// Error
return generateErrorResponse('Error message');
```

### 5. Model Associations
```javascript
// In Model.associate(models):
Model.belongsTo(models.Parent, {
  foreignKey: 'parent_id',
  as: 'parent'
});

Model.hasMany(models.Child, {
  foreignKey: 'model_id',
  as: 'children'
});
```

### 6. Include Associations with Optimization
```javascript
const data = await Model.findOne({
  where: { id },
  attributes: ['id', 'name'], // Parent fields
  include: [{
    model: RelatedModel,
    as: 'relation',
    attributes: ['id', 'field'], // Related fields only
    where: { status: 'active' }
  }]
});
```

---

## Environment Variables (`.env`)

```env
# Server
PORT=4000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=database_name
DB_USER=root
DB_PASSWORD=password
DB_DIALECT=mysql

# JWT
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d
```

---

## NPM Scripts

```json
{
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "migrate": "sequelize-cli db:migrate",
    "migrate:undo": "sequelize-cli db:migrate:undo",
    "seed": "sequelize-cli db:seed:all"
  }
}
```

---

## Sequelize CLI Configuration (`.sequelizerc`)

```javascript
const path = require('path');

module.exports = {
  'config': path.resolve('config', 'database.js'),
  'models-path': path.resolve('graphql', 'models'),
  'seeders-path': path.resolve('seeders'),
  'migrations-path': path.resolve('migrations')
};
```

---

## API Endpoints

### GraphQL Endpoint
- **URL**: `http://localhost:4000/graphql`
- **Method**: POST
- **GraphiQL**: Enabled in development

### Health Check
- **URL**: `http://localhost:4000/health`
- **Method**: GET
- **Response**: `{ status: 'OK', timestamp: '...' }`

---

## Development Workflow

### 1. Create New Feature

#### Step 1: Create Migration
```bash
npx sequelize-cli migration:generate --name create-feature-table
```

#### Step 2: Define Model
Create `graphql/models/Feature.js`

#### Step 3: Add to Model Index
Import and associate in `graphql/models/index.js`

#### Step 4: Create GraphQL Types
Define types in `graphql/types/featureTypes.js`

#### Step 5: Create Query/Mutation
Create resolver in `graphql/queries/` or `graphql/mutations/`

#### Step 6: Register in Schema
Add to `graphql/schema.js`

### 2. Run Migrations
```bash
npm run migrate
```

### 3. Start Development Server
```bash
npm run dev
```

---

## Testing with Apollo Studio

1. Open Apollo Studio Sandbox: https://studio.apollographql.com/sandbox/explorer
2. Set endpoint: `http://localhost:4000/graphql`
3. Write queries/mutations
4. Test with authentication headers:
```json
{
  "Authorization": "Bearer <your-jwt-token>"
}
```

---

## Common GraphQL Operations

### Query Example
```graphql
query GetUser($id: Int!) {
  getUserById(id: $id) {
    success
    message
    data {
      usr_id
      usr_name
      usr_email
    }
  }
}
```

### Mutation Example
```graphql
mutation Register($input: RegisterInput!) {
  register(input: $input) {
    success
    message
    data {
      token
      user {
        usr_id
        usr_name
        usr_email
      }
    }
  }
}
```

---

## Security Considerations

1. **JWT Authentication**: All protected routes check JWT token
2. **Role-Based Access**: Use `requireRole()` for admin/moderator routes
3. **Input Validation**: Validate all inputs before processing
4. **SQL Injection**: Sequelize ORM prevents SQL injection
5. **Password Hashing**: Use bcryptjs for password hashing
6. **CORS**: Configure CORS for production
7. **Environment Variables**: Never commit `.env` file

---

## Scaling Recommendations

1. **Database Indexing**: Add indexes on frequently queried fields
2. **Query Optimization**: Always use `attributes` to fetch only needed fields
3. **Caching**: Implement Redis for frequently accessed data
4. **Connection Pooling**: Configure Sequelize connection pool
5. **Rate Limiting**: Add rate limiting middleware
6. **Load Balancing**: Use PM2 or cluster mode for production
7. **Database Replication**: Set up read replicas for heavy read operations

---

## Folder Creation Checklist

When starting a new project with this structure:

```bash
mkdir -p config graphql/models graphql/queries graphql/mutations graphql/types
mkdir -p helpers utils migrations public
touch .env .env.example .gitignore .sequelizerc
touch index.js config/index.js config/connection.js config/database.js
touch graphql/schema.js graphql/models/index.js
touch helpers/auth.helper.js helpers/authMiddleware.js helpers/api.helper.js
touch utils/jwt.js utils/logger.js utils/response.js
```

---

## Dependencies Installation

```bash
npm install express graphql graphql-http sequelize mysql2 dotenv bcryptjs jsonwebtoken cors
npm install --save-dev nodemon sequelize-cli
```

---

## Summary

This backend structure provides:
- ✅ Clear separation of concerns
- ✅ Scalable architecture
- ✅ Type-safe GraphQL API
- ✅ Robust authentication
- ✅ Database migration support
- ✅ Optimized database queries
- ✅ Transaction support
- ✅ Error handling
- ✅ Logging utilities
- ✅ Easy to maintain and extend

Use this structure as a template for all Node.js + GraphQL + Sequelize projects.
