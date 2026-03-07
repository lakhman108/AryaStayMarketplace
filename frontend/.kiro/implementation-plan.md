# Frontend Implementation Plan

## Project: AryaStay Marketplace Frontend

---

## Phase 1: Foundation & Authentication (Week 1)
**Priority: CRITICAL** - Users can't do anything without auth

### 1.1 Setup & Infrastructure
- [x] Next.js 15 + TypeScript setup
- [x] Tailwind CSS v4 + shadcn/ui
- [x] ESLint + Prettier + Husky
- [x] GraphQL Codegen setup
- [x] TanStack Query setup
- [x] API client with Next.js proxy
- [x] Environment validation
- [ ] Error boundaries (app/error.tsx, app/not-found.tsx)
- [ ] SEO helpers (lib/seo.ts)
- [ ] Robots & Sitemap (app/robots.ts, app/sitemap.ts)

### 1.2 GraphQL Integration
- [x] GraphQL client setup
- [x] Health check implementation
- [ ] Generate all GraphQL types from backend schema
- [ ] Create GraphQL query files for auth
- [ ] Create GraphQL query files for user
- [ ] Create GraphQL query files for property

### 1.3 Authentication Services & Hooks
- [x] auth.graphql (login, register, verifyEmail, etc.)
- [x] auth.ts (export documents)
- [x] auth.service.ts
- [x] use-auth.ts (all auth hooks)
- [x] use-auth-store.ts (Zustand for auth state)

### 1.4 Authentication Pages
- [x] /website/login/page.tsx
- [x] /website/register/page.tsx
- [x] /website/verify-email/page.tsx
- [ ] /website/forgot-password/page.tsx (future)
- [x] /website/page.tsx (landing page with links)

**Features:**
- [x] Login form with email/password
- [x] Register form with validation
- [x] Email verification with 6-digit code
- [x] Google OAuth button (placeholder)
- [x] Form validation with React Hook Form + Zod
- [x] Error handling
- [x] Loading states
- [x] Success messages
- [ ] Redirect after login (needs auth guard)

### 1.5 Authentication Components
- [x] login-form.tsx
- [x] register-form.tsx
- [x] verify-email-form.tsx
- [x] google-auth-button.tsx
- [ ] auth-guard.tsx (protect routes)

---

## Phase 2: User Profile & Dashboard (Week 2) ✅ COMPLETE
**Priority: HIGH** - Users need to manage their profile

### 2.1 User Services & Hooks ✅
**Files created:**
```
src/
├── lib/graphql/queries/
│   ├── user.graphql (getMe, updateUser) ✅
│   └── user.ts ✅
├── services/
│   └── user.service.ts ✅
└── hooks/
    └── use-user.ts (useUser, useUpdateUser) ✅
```

### 2.2 User Profile Pages ✅
**Pages created:**
```
app/
├── (dashboard)/
│   ├── dashboard/
│   │   ├── page.tsx (redirect to profile) ✅
│   │   ├── profile/
│   │   │   ├── page.tsx (view profile) ✅
│   │   │   └── edit/
│   │   │       └── page.tsx (edit profile) ✅
│   │   └── settings/
│   │       └── page.tsx (account settings) ✅
│   └── layout.tsx (dashboard layout with sidebar) ✅
```

**Features implemented:**
- ✅ View user profile with all details
- ✅ Edit profile (name, phone, address)
- ✅ Account settings page
- ✅ Dashboard layout with sidebar navigation
- ✅ Responsive design (mobile + desktop)
- ✅ Loading states and error handling
- ✅ Form validation with React Hook Form + Zod
- ✅ Integration with auth store
- ⏳ Change password (future)
- ⏳ Profile picture upload (future)

---

## Phase 3: Property Listing Creation (Week 3-4)
**Priority: CRITICAL** - Core feature of the platform

### 3.1 Property Services & Hooks
**Files to create:**
```
src/
├── lib/graphql/queries/
│   ├── property.graphql (all property queries/mutations)
│   └── property.ts
├── services/
│   └── property.service.ts
└── hooks/
    ├── use-property.ts
    ├── use-create-property.ts
    ├── use-save-listing-step.ts
    ├── use-upload-property-image.ts
    └── use-property-progress.ts
```

### 3.2 Property Listing Flow (16 Steps)
**Pages to create:**
```
app/
├── (host)/
│   ├── become-a-host/
│   │   ├── [propertyId]/
│   │   │   ├── about/
│   │   │   │   └── page.tsx (Step 1: Introduction)
│   │   │   ├── structure/
│   │   │   │   └── page.tsx (Step 2: Structure type)
│   │   │   ├── privacy-type/
│   │   │   │   └── page.tsx (Step 3: Privacy type)
│   │   │   ├── location/
│   │   │   │   └── page.tsx (Step 4: Location)
│   │   │   ├── floor-plan/
│   │   │   │   └── page.tsx (Step 5: Floor plan)
│   │   │   ├── bathrooms/
│   │   │   │   └── page.tsx (Step 6: Bathrooms)
│   │   │   ├── stand-out/
│   │   │   │   └── page.tsx (Step 7: Stand out)
│   │   │   ├── photos/
│   │   │   │   └── page.tsx (Step 8: Photos)
│   │   │   ├── title/
│   │   │   │   └── page.tsx (Step 9: Title)
│   │   │   ├── description/
│   │   │   │   └── page.tsx (Step 10: Description)
│   │   │   ├── finish-setup/
│   │   │   │   └── page.tsx (Step 11: Finish)
│   │   │   ├── instant-book/
│   │   │   │   └── page.tsx (Step 12: Instant book)
│   │   │   ├── price/
│   │   │   │   └── page.tsx (Step 13: Price)
│   │   │   ├── weekend-price/
│   │   │   │   └── page.tsx (Step 14: Weekend price)
│   │   │   ├── discounts/
│   │   │   │   └── page.tsx (Step 15: Discounts)
│   │   │   └── occupancy/
│   │   │       └── page.tsx (Step 16: Occupancy)
│   │   └── page.tsx (Start listing)
│   └── layout.tsx (host layout)
```

### 3.3 Property Listing Components
**Components to create:**
```
components/
├── property/
│   ├── listing-progress.tsx (progress bar)
│   ├── listing-step-wrapper.tsx (wrapper for each step)
│   ├── structure-selector.tsx
│   ├── privacy-type-selector.tsx
│   ├── location-form.tsx
│   ├── floor-plan-form.tsx
│   ├── bathroom-form.tsx
│   ├── photo-uploader.tsx
│   ├── title-form.tsx
│   ├── description-form.tsx
│   ├── pricing-form.tsx
│   ├── discount-form.tsx
│   └── occupancy-form.tsx
```

### 3.4 Property Listing Store
**Store to create:**
```
stores/
└── use-property-listing-store.ts (Zustand for listing state)
```

---

## Phase 4: Property Management Dashboard (Week 5)
**Priority: HIGH** - Hosts need to manage their properties

### 4.1 Property Dashboard Pages
**Pages to create:**
```
app/
├── (host)/
│   ├── properties/
│   │   ├── page.tsx (list all properties)
│   │   ├── [propertyId]/
│   │   │   ├── page.tsx (property details)
│   │   │   ├── edit/
│   │   │   │   └── page.tsx (edit property)
│   │   │   └── photos/
│   │   │       └── page.tsx (manage photos)
│   │   └── new/
│   │       └── page.tsx (create new property)
```

### 4.2 Property Dashboard Components
**Components to create:**
```
components/
├── property/
│   ├── property-card.tsx
│   ├── property-list.tsx
│   ├── property-details.tsx
│   ├── property-edit-form.tsx
│   ├── property-photo-manager.tsx
│   └── property-status-badge.tsx
```

---

## Phase 5: Public Property Pages (Week 6)
**Priority: MEDIUM** - Users need to view properties

### 5.1 Public Property Pages
**Pages to create:**
```
app/
├── (website)/
│   ├── properties/
│   │   ├── page.tsx (property search/list)
│   │   └── [propertyId]/
│   │       └── page.tsx (property detail page)
│   ├── search/
│   │   └── page.tsx (search results)
│   └── page.tsx (homepage)
```

### 5.2 Public Property Components
**Components to create:**
```
components/
├── property/
│   ├── property-search-form.tsx
│   ├── property-filters.tsx
│   ├── property-grid.tsx
│   ├── property-detail-view.tsx
│   ├── property-gallery.tsx
│   ├── property-amenities.tsx
│   ├── property-location-map.tsx
│   └── property-reviews.tsx (future)
```

---

## Phase 6: Admin Panel (Week 7)
**Priority: LOW** - Admin features

### 6.1 Admin Pages
**Pages to create:**
```
app/
├── (admin)/
│   ├── dashboard/
│   │   └── page.tsx
│   ├── users/
│   │   ├── page.tsx (list users)
│   │   └── [userId]/
│   │       └── page.tsx (user details)
│   ├── properties/
│   │   ├── page.tsx (list properties)
│   │   └── [propertyId]/
│   │       └── page.tsx (property review)
│   └── layout.tsx (admin layout)
```

### 6.2 Admin Components
**Components to create:**
```
components/
├── admin/
│   ├── user-table.tsx
│   ├── user-actions.tsx
│   ├── property-table.tsx
│   ├── property-review.tsx
│   └── admin-stats.tsx
```

---

## Phase 7: Shared Components & UI (Ongoing)
**Priority: HIGH** - Needed throughout

### 7.1 Layout Components
```
components/
├── layouts/
│   ├── header.tsx
│   ├── footer.tsx
│   ├── sidebar.tsx
│   └── mobile-nav.tsx
```

### 7.2 Shared Components
```
components/
├── shared/
│   ├── loading-spinner.tsx
│   ├── error-message.tsx
│   ├── success-message.tsx
│   ├── confirmation-dialog.tsx
│   ├── image-upload.tsx
│   ├── pagination.tsx
│   ├── search-input.tsx
│   └── date-picker.tsx
```

### 7.3 Form Components
```
components/
├── forms/
│   ├── form-input.tsx
│   ├── form-textarea.tsx
│   ├── form-select.tsx
│   ├── form-checkbox.tsx
│   ├── form-radio.tsx
│   └── form-error.tsx
```

---

## Implementation Order (Recommended)

### Sprint 1 (Week 1): Foundation
1. ✅ Setup infrastructure (DONE)
2. ✅ Auth GraphQL queries & types (DONE)
3. ✅ Auth services & hooks (DONE)
4. ✅ Auth pages (login, register, verify) (DONE)
5. ✅ Auth components (DONE)
6. ✅ Google OAuth integration (DONE)
7. ✅ Airbnb-style modal auth flow (DONE)
8. ⏳ Auth guard component (NEXT - Phase 2)
9. ⏳ Error boundaries & SEO (NEXT - Phase 2)

### Sprint 2 (Week 2): User Management ✅ COMPLETE
1. ✅ User services & hooks
2. ✅ User profile pages
3. ✅ Dashboard layout with sidebar
4. ✅ Profile view and edit pages
5. ✅ Settings page
6. ✅ Form validation and error handling

### Sprint 3 (Week 3): Property Listing - Part 1
1. Property services & hooks
2. Property listing store
3. Steps 1-8 (About to Photos)
4. Listing progress component

### Sprint 4 (Week 4): Property Listing - Part 2
1. Steps 9-16 (Title to Occupancy)
2. Property listing completion
3. Testing full flow

### Sprint 5 (Week 5): Property Management
1. Property dashboard pages
2. Property management components
3. Photo management
4. Property editing

### Sprint 6 (Week 6): Public Pages
1. Homepage
2. Property search/list
3. Property detail page
4. Search functionality

### Sprint 7 (Week 7): Admin & Polish
1. Admin panel
2. User management (admin)
3. Property review (admin)
4. Final testing & bug fixes

---

## Technical Decisions

### State Management:
- **Server State**: TanStack Query (all API data)
- **Global State**: Zustand (auth, property listing progress)
- **Form State**: React Hook Form + Zod
- **URL State**: Next.js searchParams (filters, pagination)

### File Structure:
```
src/
├── app/                    # Next.js pages
│   ├── (auth)/            # Auth pages
│   ├── (dashboard)/       # User dashboard
│   ├── (host)/            # Host pages
│   ├── (admin)/           # Admin pages
│   └── (website)/         # Public pages
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── shared/           # Shared components
│   ├── auth/             # Auth components
│   ├── user/             # User components
│   ├── property/         # Property components
│   ├── admin/            # Admin components
│   ├── forms/            # Form components
│   └── layouts/          # Layout components
├── lib/                   # Libraries & utilities
│   ├── graphql/          # GraphQL client & queries
│   ├── api-client.ts     # REST API client
│   ├── env.ts            # Environment validation
│   └── seo.ts            # SEO helpers
├── services/              # Business logic
│   ├── auth.service.ts
│   ├── user.service.ts
│   └── property.service.ts
├── hooks/                 # Custom React hooks
│   ├── use-auth.ts
│   ├── use-user.ts
│   └── use-property.ts
├── stores/                # Zustand stores
│   ├── use-auth-store.ts
│   └── use-property-listing-store.ts
└── types/                 # TypeScript types
    └── index.ts
```

---

## Success Criteria

### Phase 1 Complete:
- [ ] Users can register
- [ ] Users can login
- [ ] Users can verify email
- [ ] Google OAuth works
- [ ] Auth state persists

### Phase 2 Complete: ✅
- ✅ Users can view profile
- ✅ Users can edit profile
- ✅ Dashboard layout with sidebar navigation
- ✅ Settings page
- ✅ Responsive design
- ✅ Loading states and error handling
- ✅ Form validation
- ✅ Integration with auth system

### Phase 3 Complete:
- [ ] Hosts can create property listing
- [ ] All 16 steps work
- [ ] Images can be uploaded
- [ ] Progress is saved
- [ ] Listing can be completed

### Phase 4 Complete:
- [ ] Hosts can view all properties
- [ ] Hosts can edit properties
- [ ] Hosts can manage photos
- [ ] Property status can be changed

### Phase 5 Complete:
- [ ] Users can search properties
- [ ] Users can view property details
- [ ] Homepage shows featured properties

### Phase 6 Complete:
- [ ] Admins can view all users
- [ ] Admins can enable/disable users
- [ ] Admins can review properties
- [ ] Admin dashboard shows stats

---

## Next Steps

1. **Immediate**: Generate all GraphQL types from backend schema
2. **Next**: Create auth services and hooks
3. **Then**: Build auth pages (login, register, verify)
4. **After**: User profile and dashboard

**Ready to start?** Let's begin with Phase 1!
