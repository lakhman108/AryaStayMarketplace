# Host Onboarding Implementation Plan

## Requirements Analysis

### 1. Role-Based Access Control
- User can have multiple roles: Guest (default), Host
- When user switches to "Host" mode:
  - If NOT registered as host → Show error, redirect to register
  - If registered as host BUT no property listed → Show onboarding flow
  - If registered as host AND has properties → Show dashboard

### 2. Host Onboarding Flow (Airbnb Style)
Based on the provided images:

**Step 1: Community Commitment**
- Show Airbnb-style community commitment page
- "Agree and continue" button
- "Decline" button

**Step 2: Get Started**
- Welcome screen with 3 steps overview:
  1. Tell us about your place
  2. Make it stand out
  3. Finish up and publish
- "Get started" button

**Step 3: Property Type Selection**
- "Which of these best describes your place?"
- Options: House, Flat/apartment, Barn, Bed & breakfast, Boat, Cabin, Campervan/motorhome, Casa particular, Castle, Cave, Container, Cycladic home, Dammuso, Dome, Earth home, etc.
- Grid layout with icons

**Step 4-16: Property Details**
- Follow the 16-step flow from backend

### 3. Google Maps Integration
- API Key: AIzaSyAJ38D4vfd0flFzmXoEPim9J0ye0mPyLi8
- Services needed:
  - Places Autocomplete
  - Geocoding
  - Geolocation (device location)
- Error handling for permissions
- Persist location to localStorage

### 4. Static Property Type Data
Since there's no super admin panel yet, use static values for:
- Property structures (House, Apartment, etc.)
- Privacy types (Entire place, Private room, Shared room)
- Amenities
- House rules

## Implementation Steps

### Phase 1: Setup & Infrastructure
1. Add Google Maps API key to env
2. Create property type constants
3. Create location utilities
4. Update auth flow to handle host registration

### Phase 2: Host Access Control
1. Update host layout to check for host role
2. Create host registration flow
3. Add role switching UI in profile

### Phase 3: Onboarding Flow
1. Community commitment page
2. Get started page
3. Property type selection
4. 16-step property listing flow

### Phase 4: Google Maps Integration
1. Load Google Maps script
2. Create location autocomplete component
3. Create map display component
4. Add geolocation support

## File Structure

```
frontend/src/
├── lib/
│   ├── constants/
│   │   └── property-types.ts (static property data)
│   └── utils/
│       ├── google-maps.ts (Maps utilities)
│       └── geolocation.ts (Location utilities)
├── components/
│   ├── maps/
│   │   ├── google-maps-provider.tsx
│   │   ├── location-autocomplete.tsx
│   │   └── map-display.tsx
│   └── property/
│       ├── property-type-selector.tsx
│       └── community-commitment.tsx
├── app/
│   └── (host)/
│       └── become-a-host/
│           ├── page.tsx (Get started)
│           ├── commitment/page.tsx (Community commitment)
│           └── [propertyId]/
│               ├── structure/page.tsx (Property type)
│               └── ... (other steps)
```

## Next Actions
1. Create property type constants
2. Create Google Maps utilities
3. Update host layout with proper role checking
4. Create community commitment page
5. Update get started page
6. Create property type selection page
