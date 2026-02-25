# GraphQL Backend with Node.js & Sequelize

A complete Node.js GraphQL backend with Sequelize ORM, featuring user authentication, enable/disable functionality, and clean architecture.

## Project Structure

```
├── config/               # Configuration files
│   ├── database.js       # Database configuration
│   └── index.js          # App configuration
├── models/               # Database connection layer
│   └── index.js          # Sequelize connection & model registration
├── graphql/              # GraphQL layer
│   ├── models/           # All Sequelize model definitions
│   │   ├── index.js      # Model exports
│   │   └── User.js       # User model
│   ├── schema.js         # Main schema
│   ├── types/            # GraphQL types
│   ├── queries/          # GraphQL queries
│   └── mutations/        # GraphQL mutations
├── helpers/              # Helper functions
│   ├── authMiddleware.js
│   ├── errorHandler.js
│   └── validators.js
├── utils/                # Utility functions
│   ├── jwt.js
│   ├── logger.js
│   └── response.js
├── migrations/           # Database migrations
├── seeders/              # Database seeders
├── public/               # Static files
├── index.js              # App entry point
├── .env.example          # Environment variables example
├── .sequelizerc          # Sequelize CLI config
└── package.json
```

## Features

- ✅ GraphQL API with GraphQL Yoga v5
- ✅ Sequelize ORM with MySQL
- ✅ User authentication (JWT with HTTP-only cookies)
- ✅ Refresh token mechanism (30-day validity)
- ✅ Email verification with 6-digit codes
- ✅ Google OAuth integration
- ✅ User roles system (user, admin, host)
- ✅ Property management with image uploads
- ✅ S3 file storage with automatic image compression
- ✅ Password hashing with bcrypt
- ✅ Redis caching
- ✅ Rate limiting
- ✅ Response compression
- ✅ Security headers (Helmet)
- ✅ GraphQL introspection control
- ✅ Clean architecture
- ✅ Error handling
- ✅ Logging utility
- ✅ GraphiQL interface (development)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

**Important Environment Variables**:

```env
# GraphQL Introspection Control
# Set to 'true' to disable schema exploration in Apollo Studio (recommended for production)
# Comment out or set to 'false' to enable introspection (recommended for development)
# DISABLE_INTROSPECTION=false

# For development: Keep introspection enabled
DISABLE_INTROSPECTION=false

# For production: Disable introspection for security
# DISABLE_INTROSPECTION=true
```

See `INTROSPECTION_CONTROL.md` for detailed documentation.

### 3. Setup Database

Make sure PostgreSQL is running, then create the database:

```bash
createdb graphql_db
```

### 4. Run Migrations

```bash
npm run migrate
```

### 5. Start the Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:4000/graphql`

## GraphQL API Examples

### Register User

```graphql
mutation {
  register(
    username: "johndoe"
    email: "john@example.com"
    password: "password123"
    firstName: "John"
    lastName: "Doe"
  ) {
    token
    user {
      id
      username
      email
      isEnabled
    }
  }
}
```

### Login

```graphql
mutation {
  login(
    email: "john@example.com"
    password: "password123"
  ) {
    token
    user {
      id
      username
      email
    }
  }
}
```

### Get All Users (Authenticated)

```graphql
query {
  users {
    id
    username
    email
    isEnabled
    role
  }
}
```

### Get Current User

```graphql
query {
  me {
    id
    username
    email
    firstName
    lastName
  }
}
```

### Update User

```graphql
mutation {
  updateUser(
    id: "user-id-here"
    firstName: "Jane"
    lastName: "Smith"
  ) {
    id
    firstName
    lastName
  }
}
```

### Enable/Disable User (Admin only)

```graphql
mutation {
  toggleUserStatus(
    id: "user-id-here"
    isEnabled: false
  ) {
    id
    username
    isEnabled
  }
}
```

### Delete User (Admin only)

```graphql
mutation {
  deleteUser(id: "user-id-here")
}
```

## Authentication

Include the JWT token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## User Roles

- `user` - Regular user
- `moderator` - Moderator with extended permissions
- `admin` - Full access including enable/disable users

## Database Models

### User Model

- `id` (UUID) - Primary key
- `username` (String) - Unique username
- `email` (String) - Unique email
- `password` (String) - Hashed password
- `firstName` (String) - First name
- `lastName` (String) - Last name
- `isActive` (Boolean) - Active status
- `isEnabled` (Boolean) - Enable/disable flag
- `role` (Enum) - User role
- `lastLogin` (Date) - Last login timestamp
- `createdAt` (Date) - Creation timestamp
- `updatedAt` (Date) - Update timestamp

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run migrate` - Run database migrations
- `npm run migrate:undo` - Undo last migration
- `npm run seed` - Run database seeders

## License

ISC
