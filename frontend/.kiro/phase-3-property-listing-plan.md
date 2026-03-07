# Phase 3: Property Listing Creation - Implementation Plan

## Backend Analysis Complete ✅

### Available Backend Endpoints:
1. `createPropertyDraft(hostId)` - Creates draft property and initializes all 16 steps
2. `saveListingStep(propertyId, step, payload)` - Saves data for each step
3. `getUserPropertyListings(page, limit)` - Gets user's properties with pagination
4. `getPropertyProgress(propertyId)` - Gets completion progress
5. `uploadPropertyImage(propertyId, file, caption, isCover, sortOrder)` - Upload images
6. `deletePropertyImage(photoId)` - Delete images

### 16-Step Flow (Airbnb Style):

**Chapter 1: About Your Place**
1. `CHAPTER_ABOUT_YOUR_PLACE` - Introduction screen (no data)
2. `STRUCTURE` - Property type (house, apartment, etc.)
3. `PRIVACY_TYPE` - Entire place, private room, shared room
4. `LOCATION` - Full address with map
5. `FLOOR_PLAN` - Bedrooms, beds, bathrooms, guests
6. `BATHROOMS` - Bathroom details
7. `OCCUPANCY` - Max occupancy rules

**Chapter 2: Stand Out**
8. `CHAPTER_STAND_OUT` - Introduction screen (no data)
9. `PHOTO_LANDING` - Upload property photos
10. `TITLE` - Property title (max 50 chars)
11. `DESCRIPTION` - Property description

**Chapter 3: Finish Setup**
12. `CHAPTER_FINISH_SETUP` - Introduction screen (no data)
13. `INSTANT_BOOK` - Enable/disable instant booking
14. `PRICE` - Base price, cleaning fee, service fee
15. `PRICE_WEEKEND` - Weekend pricing (optional)
16. `DISCOUNT` - Weekly, monthly, early bird, last minute discounts

---

## Frontend Implementation Plan

### Architecture (Following .kiro Rules):
```
components → hooks → services → API
```

### File Structure:
```
src/
├── lib/graphql/queries/
│   ├── property.graphql (all property queries/mutations)
│   └── property.ts (export documents)
├── services/
│   └── property.service.ts
├── hooks/
│   ├── use-property.ts
│   ├── use-create-property.ts
│   ├── use-save-listing-step.ts
│   └── use-upload-property-image.ts
├── stores/
│   └── use-property-listing-store.ts (Zustand for listing state)
├── app/
│   └── (host)/
│       └── become-a-host/
│           ├── [propertyId]/
│           │   ├── about/page.tsx (Step 1)
│           │   ├── structure/page.tsx (Step 2)
│           │   ├── privacy-type/page.tsx (Step 3)
│           │   ├── location/page.tsx (Step 4)
│           │   ├── floor-plan/page.tsx (Step 5)
│           │   ├── bathrooms/page.tsx (Step 6)
│           │   ├── occupancy/page.tsx (Step 7)
│           │   ├── stand-out/page.tsx (Step 8)
│           │   ├── photos/page.tsx (Step 9)
│           │   ├── title/page.tsx (Step 10)
│           │   ├── description/page.tsx (Step 11)
│           │   ├── finish-setup/page.tsx (Step 12)
│           │   ├── instant-book/page.tsx (Step 13)
│           │   ├── price/page.tsx (Step 14)
│           │   ├── weekend-price/page.tsx (Step 15)
│           │   └── discounts/page.tsx (Step 16)
│           └── page.tsx (Start listing - creates draft)
│       └── layout.tsx (Host layout with progress bar)
└── components/
    └── property/
        ├── listing-progress.tsx (Progress bar component)
        ├── listing-step-wrapper.tsx (Wrapper for each step)
        ├── structure-selector.tsx
        ├── privacy-type-selector.tsx
        ├── location-form.tsx
        ├── floor-plan-form.tsx
        ├── bathroom-form.tsx
        ├── photo-uploader.tsx
        ├── title-form.tsx
        ├── description-form.tsx
        ├── pricing-form.tsx
        └── discount-form.tsx
```

---

## User Flow (Airbnb Style):

### 1. User clicks "Become a host" or "List your property"
- If not registered as host → Show error, redirect to register with `registerAsHost: true`
- If registered as host → Check if they have a Host record in backend
- Create Host record if needed (backend should handle this)

### 2. Start Listing Page (`/become-a-host`)
- Shows welcome screen
- "Get started" button
- Creates property draft via `createPropertyDraft` mutation
- Redirects to first step: `/become-a-host/[propertyId]/about`

### 3. Each Step Page
- Shows progress bar at top (X of 16 steps completed)
- Shows step content
- "Back" and "Next" buttons
- Auto-saves on "Next"
- Redirects to next incomplete step

### 4. Chapter Pages (Introduction Screens)
- No form, just information
- "Continue" button
- Marks step as completed
- Redirects to next step

### 5. Final Step (Discounts)
- After saving, checks if all steps completed
- If complete → Property status changes to "active"
- Shows success screen
- Redirects to property management dashboard

---

## Implementation Steps:

### Step 1: GraphQL Setup ✅
- [ ] Create `property.graphql` with all queries/mutations
- [ ] Run codegen
- [ ] Create `property.ts` exports

### Step 2: Service Layer ✅
- [ ] Create `property.service.ts`
- [ ] Methods: createDraft, saveStep, getProgress, getUserProperties, uploadImage

### Step 3: Hooks Layer ✅
- [ ] Create `use-property.ts` (useUserProperties, usePropertyProgress)
- [ ] Create `use-create-property.ts` (useCreateProperty)
- [ ] Create `use-save-listing-step.ts` (useSaveListingStep)
- [ ] Create `use-upload-property-image.ts` (useUploadPropertyImage)

### Step 4: Store Layer ✅
- [ ] Create `use-property-listing-store.ts` (Zustand)
- [ ] Store: currentPropertyId, currentStep, completedSteps, progress

### Step 5: Layout & Progress ✅
- [ ] Create host layout with progress bar
- [ ] Create listing-progress component
- [ ] Create listing-step-wrapper component

### Step 6: Start Listing Page ✅
- [ ] Create `/become-a-host/page.tsx`
- [ ] Welcome screen
- [ ] Create draft button
- [ ] Redirect to first step

### Step 7: Chapter 1 Steps (About Your Place) ✅
- [ ] Step 1: About (introduction)
- [ ] Step 2: Structure (property type selector)
- [ ] Step 3: Privacy Type (entire place, private room, shared)
- [ ] Step 4: Location (address form with map)
- [ ] Step 5: Floor Plan (bedrooms, beds, guests)
- [ ] Step 6: Bathrooms (bathroom details)
- [ ] Step 7: Occupancy (max occupancy)

### Step 8: Chapter 2 Steps (Stand Out) ✅
- [ ] Step 8: Stand Out (introduction)
- [ ] Step 9: Photos (image uploader)
- [ ] Step 10: Title (property title)
- [ ] Step 11: Description (property description)

### Step 9: Chapter 3 Steps (Finish Setup) ✅
- [ ] Step 12: Finish Setup (introduction)
- [ ] Step 13: Instant Book (toggle)
- [ ] Step 14: Price (base price, fees)
- [ ] Step 15: Weekend Price (optional)
- [ ] Step 16: Discounts (weekly, monthly, etc.)

### Step 10: Success & Redirect ✅
- [ ] Success screen after completion
- [ ] Redirect to property management

---

## Rules to Follow (CRITICAL):

1. ✅ NO console.log statements
2. ✅ NO any types
3. ✅ Kebab-case file naming
4. ✅ Architecture: components → hooks → services → API
5. ✅ TanStack Query for server state
6. ✅ Zustand for global client state
7. ✅ React Hook Form + Zod for forms
8. ✅ Proper error handling
9. ✅ Loading states
10. ✅ Build must pass with ZERO errors
11. ✅ User-friendly Airbnb-style flow
12. ✅ Responsive design
13. ✅ Accessibility (proper labels, ARIA)

---

## Next Action:

Start with Step 1: Create GraphQL queries for property operations.
