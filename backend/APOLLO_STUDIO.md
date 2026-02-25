# 🚀 Using Apollo Studio Sandbox

Your GraphQL server is now configured with **introspection enabled** and ready to use with Apollo Studio Sandbox!

## 📍 Server Information

- **GraphQL Endpoint**: `http://localhost:4000/graphql`
- **Server Status**: Running ✅
- **Introspection**: Enabled ✅
- **CORS**: Enabled for all origins ✅

## 🔗 Connect to Apollo Studio

### Step 1: Open Apollo Studio Sandbox
Visit: **https://studio.apollographql.com/sandbox/explorer**

### Step 2: Enter Your Endpoint
In the connection dialog, enter:
```
http://localhost:4000/graphql
```

### Step 3: Click "Connect"
Apollo Studio will automatically introspect your schema and load all available queries and mutations!

## 🎯 Testing Queries & Mutations

### Example 1: Register a New User

```graphql
mutation RegisterUser {
  register(
    username: "johndoe"
    email: "john@example.com"
    password: "password123"
    firstName: "John"
    lastName: "Doe"
  ) {
    success
    message
    data {
      token
      user {
        usr_id
        usr_username
        usr_email
      }
    }
  }
}
```

### Example 2: Login

```graphql
mutation Login {
  login(
    email: "john@example.com"
    password: "password123"
  ) {
    success
    message
    data {
      token
      user {
        usr_id
        usr_username
        usr_email
        usr_role
      }
    }
  }
}
```

**Copy the token from the response!**

### Example 3: Get Current User (Authenticated)

1. Click "Headers" at the bottom of Apollo Studio
2. Add a new header:
   - **Key**: `Authorization`
   - **Value**: `Bearer YOUR_JWT_TOKEN_HERE`

Then run:

```graphql
query GetMe {
  me {
    success
    message
    data {
      usr_id
      usr_username
      usr_email
      usr_first_name
      usr_last_name
      usr_role
    }
  }
}
```

### Example 4: Get All Users (Authenticated)

```graphql
query GetAllUsers {
  users {
    success
    message
    data {
      usr_id
      usr_username
      usr_email
      usr_role
      usr_is_enabled
      usr_created_at
    }
  }
}
```

### Example 5: Update User Profile

```graphql
mutation UpdateUser {
  updateUser(
    id: 1
    firstName: "Jane"
    lastName: "Smith"
    city: "New York"
  ) {
    success
    message
    data {
      usr_id
      usr_first_name
      usr_last_name
      usr_city
    }
  }
}
```

### Example 6: Toggle User Status (Admin Only)

```graphql
mutation ToggleUserStatus {
  toggleUserStatus(
    id: 2
    isEnabled: false
  ) {
    success
    message
    data {
      usr_id
      usr_username
      usr_is_enabled
    }
  }
}
```

### Example 7: Delete User (Admin Only)

```graphql
mutation DeleteUser {
  deleteUser(id: 2) {
    success
    message
    data
  }
}
```

## 🔐 Authentication Flow

1. **Register** or **Login** to get a JWT token
2. Copy the token from the response
3. In Apollo Studio, click "Headers" (bottom panel)
4. Add header: `Authorization: Bearer YOUR_TOKEN`
5. Now you can make authenticated requests!

## 📊 Available Queries

- `users` - Get all users (requires auth, moderator+)
- `user(id: Int!)` - Get user by ID (requires auth)
- `me` - Get current user profile (requires auth)

## 🔧 Available Mutations

- `register(...)` - Register new user (public)
- `login(...)` - Login user (public)
- `updateUser(...)` - Update user profile (requires auth)
- `toggleUserStatus(...)` - Enable/disable user (requires admin)
- `deleteUser(...)` - Delete user (requires admin)

## 💡 Tips

1. **Use the Explorer**: Apollo Studio has a visual query builder on the left side
2. **Check Documentation**: Click on any field to see its description
3. **Save Operations**: You can save frequently used queries
4. **Variables**: Use variables for dynamic values instead of hardcoding

## 🐛 Troubleshooting

### Can't connect to server?
- Make sure the server is running: `npm run dev`
- Check the endpoint URL is correct: `http://localhost:4000/graphql`

### Authentication errors?
- Make sure you've added the Authorization header
- Check the token format: `Bearer YOUR_TOKEN` (with space)
- Token might be expired (default: 7 days)

### Schema not loading?
- Introspection is enabled by default
- Try refreshing the page
- Check server logs for errors

## 🎉 You're Ready!

Your GraphQL API is fully accessible through Apollo Studio Sandbox. Enjoy exploring your schema!
