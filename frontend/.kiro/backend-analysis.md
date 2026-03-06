# Backend Analysis & Available Features

## Backend Tech Stack
- Node.js + Express
- GraphQL (GraphQL Yoga v5)
- Sequelize ORM + MySQL
- JWT Authentication (HTTP-only cookies)
- Redis Caching
- S3 File Storage
- Email Service

---

## Available Features

### 1. Authentication & User Management

#### Queries:
- `getMe` - Get current logged-in user profile
- `getAllUsers` - Get all users (admin only)
- `getUserById(id)` - Get specific user details

#### Mutations:
- `register(email, password, firstName, lastName, phoneNumber, registerAsHost)` - User registration
- `login(email, password)` - User login
- `logout` - User logout
- `refreshToken` - Refresh access token (30-day validity)
- `verifyEmail(email, code)` - Verify email with 6-digit code
- `resendVerification(email)` - Resend verification code
- `googleAuth(token)` - Google OAuth login
- `setPassword(newPassword)` - Set password for OAuth users
- `updateUser(id, firstName, lastName, email, phoneNumber, addressLine1, addressLine2, city, postcode)` - Update user profile
- `toggleUserStatus(id, isEnabled)` - Enable/disable user (admin)
- `deleteUser(id)` - Delete user (admin)

#### User Roles:
- `user` - Regular user
- `host` - Property host
- `admin` - Administrator

---

### 2. Property Management

#### Queries:
- `getUserPropertyListings(page, limit)` - Get user's property listings with pagination
- `getPropertyProgress(propertyId)` - Get property listing completion progress
- `getPropertyImages(propertyId)` - Get all property images
- `getPropertySpaceDetails(propertyId)` - Get property space details (title, description, type, size, etc.)
- `getPropertyLocation(propertyId)` - Get property location details
- `getPropertyPricing(propertyId)` - Get property pricing details
- `getPropertyHouseRules(propertyId)` - Get property house rules

#### Mutations:
- `createPropertyDraft(hostId)` - Create new property draft
- `saveListingStep(propertyId, step, payload)` - Save property listing step
- `uploadPropertyImage(propertyId, file, caption, isCover, sortOrder)` - Upload property image
- `deletePropertyImage(photoId)` - Delete property image
- `updateProperty(propertyId, ...)` - Update property details

#### Property Listing Steps:
1. `CHAPTER_ABOUT_YOUR_PLACE` - Introduction
2. `STRUCTURE` - Property structure type
3. `PRIVACY_TYPE` - Privacy type (entire place, private room, shared room)
4. `LOCATION` - Property address
5. `FLOOR_PLAN` - Bedrooms, beds, bathrooms, guests
6. `BATHROOMS` - Bathroom details
7. `CHAPTER_STAND_OUT` - Make it stand out
8. `PHOTO_LANDING` - Photo upload
9. `TITLE` - Property title
10. `DESCRIPTION` - Property description
11. `CHAPTER_FINISH_SETUP` - Finish setup
12. `INSTANT_BOOK` - Instant booking settings
13. `PRICE` - Base pricing
14. `PRICE_WEEKEND` - Weekend pricing
15. `DISCOUNT` - Discounts (weekly, monthly, early bird, last minute)
16. `OCCUPANCY` - Occupancy rules

#### Property Status:
- `draft` - Property being created
- `pending_review` - Submitted for review
- `active` - Published and bookable
- `inactive` - Temporarily disabled
- `rejected` - Rejected by admin

---

### 3. Property Data Models

#### Property:
- Basic info (title, description, type, size, year built, floors)
- Status and visibility
- Host relationship
- Timestamps

#### PropertyLocation:
- Address (line1, line2, city, state, country, postal code)
- Coordinates (latitude, longitude)

#### PropertyFloorPlan:
- Bedrooms, beds, bathrooms
- Max guests (adults, children, infants)
- Floor number

#### PropertyPricing:
- Base price, cleaning fee, service fee
- Currency
- Weekend pricing (enabled, price)
- Discounts (weekly, monthly, early bird, last minute)

#### PropertyPhoto:
- Image URL (S3)
- Caption
- Is cover photo
- Sort order

#### PropertyBathroom:
- Bathroom count
- Bathroom type

#### PropertyListingStep:
- Step key
- Completed status
- Completion timestamp

---

## Authentication Flow

### Registration:
1. User registers with email/password
2. System sends 6-digit verification code to email
3. User verifies email with code
4. Account activated

### Login:
1. User logs in with email/password
2. System returns JWT token in HTTP-only cookie
3. Refresh token stored (30-day validity)
4. Access token expires in 7 days

### Google OAuth:
1. User authenticates with Google
2. System creates/updates user account
3. Returns JWT token
4. User can set password later if needed

---

## File Upload

### S3 Integration:
- Property images uploaded to S3
- Automatic image compression
- Unique file names
- Public URLs returned

---

## Security Features

- JWT with HTTP-only cookies
- Refresh token mechanism
- Email verification
- Password hashing (bcrypt)
- Role-based access control
- Rate limiting
- Security headers (Helmet)
- CORS configuration

---

## API Response Format

All responses follow this structure:

```typescript
{
  success: boolean;
  message?: string;
  data?: T;
}
```

---

## Missing Features (To Be Built)

### Frontend Needs:
1. ❌ Booking system
2. ❌ Reviews/ratings
3. ❌ Payment integration
4. ❌ Messaging system
5. ❌ Search/filters
6. ❌ Property availability calendar
7. ❌ Host dashboard
8. ❌ Admin panel
9. ❌ User favorites/wishlist
10. ❌ Notifications

### Backend Has (Ready to Use):
1. ✅ User authentication (email + Google OAuth)
2. ✅ User management
3. ✅ Property listing creation (multi-step)
4. ✅ Property image upload
5. ✅ Property management
6. ✅ Email verification
7. ✅ Role-based access
8. ✅ File storage (S3)

---

## Database Schema

### Users Table:
- usr_id, usr_email, usr_password
- usr_first_name, usr_last_name
- usr_phone_number
- usr_address_line1, usr_address_line2, usr_city, usr_postcode
- usr_is_active, usr_is_enabled
- usr_email_verified, usr_verification_code
- usr_google_id, usr_profile_picture
- usr_last_login, usr_created_at, usr_updated_at

### User Roles Table:
- urole_id, urole_usr_id, urole_role_name
- urole_created_at

### Hosts Table:
- host_id, host_usr_id
- host_created_at, host_updated_at

### Properties Table:
- pro_id, pro_host_id
- pro_title, pro_description
- pro_property_type, pro_property_size, pro_size_unit
- pro_year_built, pro_listing_floor, pro_total_floors
- pro_status, pro_instant_book
- pro_guest_access, pro_interaction_guests, pro_other_details, pro_your_property
- pro_max_guest, pro_night_price
- pro_pets_allowed, pro_number_of_pets
- pro_smoking_allowed, pro_events_allowed, pro_commercial_photography_allowed
- pro_quiet_hours_enabled, pro_quiet_hours_start, pro_quiet_hours_end
- pro_additional_data (JSON)
- pro_created_at, pro_updated_at

### Property Related Tables:
- property_locations
- property_floor_plans
- property_bathrooms
- property_photos
- property_pricing
- property_weekend_pricing
- property_discounts
- property_listing_steps

---

## Summary

### What Backend Provides:
1. Complete authentication system
2. User management with roles
3. Property listing creation (16-step process)
4. Property management
5. Image upload to S3
6. Email verification
7. Google OAuth

### What Frontend Needs to Build:
1. Authentication pages (login, register, verify email)
2. User profile pages
3. Property listing creation flow (16 steps)
4. Property management dashboard
5. Property detail pages
6. Image upload UI
7. Form validation
8. Error handling
9. Loading states
10. Success/error notifications
