# Learn From Past Mistakes

This document tracks mistakes made during development and the proper industrial-standard solutions that fixed them.

---

## Mistake #1: Wrong Package Version Without Verification
**Date:** 2026-03-06

**What Happened:**
Recommended `@graphql-codegen/typescript-react-query@^6.2.0` without verifying if the package version exists in npm registry.

**Error:**
```
npm error notarget No matching version found for @graphql-codegen/typescript-react-query@^6.2.0
```

**Root Cause:**
- Did not verify package versions before recommending
- Assumed package exists without checking npm registry
- Patchwork approach instead of research-first approach

**Proper Solution:**
Always verify package versions exist before recommending:
1. Check npm registry or package.json of similar projects
2. Use production-ready, stable versions from 2026
3. Never guess package versions

**Correct Packages Used:**
```json
{
  "@graphql-codegen/cli": "^5.0.3",
  "@graphql-codegen/typescript": "^4.1.2",
  "@graphql-codegen/typescript-operations": "^4.4.2",
  "@graphql-codegen/typed-document-node": "^5.0.12",
  "@tanstack/react-query": "^5.62.11",
  "graphql-request": "^7.1.2"
}
```

**Lesson Learned:**
NO PATCHWORK. Verify everything before recommending. If uncertain, ASK first.

---

## Mistake #2: Missing GraphQL Query Document
**Date:** 2026-03-06

**What Happened:**
Created `health.ts` file trying to import `graphql()` function from generated types, but codegen wasn't generating query documents because no `.graphql` files existed.

**Error:**
```
Export graphql doesn't exist in target module
```

**Root Cause:**
- Misunderstood how GraphQL Codegen works with TypedDocumentNode
- Expected `graphql()` tagged template function but codegen generates TypedDocumentNode from `.graphql` files
- Did not follow the proper codegen workflow

**Proper Solution:**
GraphQL Codegen with TypedDocumentNode requires:
1. Create `.graphql` files with actual GraphQL queries
2. Configure codegen to scan `.graphql` files: `documents: ['src/**/*.{ts,tsx,graphql}']`
3. Run codegen to generate TypedDocumentNode exports
4. Import the generated document (e.g., `HealthCheckDocument`)

**Implementation:**
```graphql
# src/lib/graphql/queries/health.graphql
query HealthCheck {
  __schema {
    queryType {
      name
    }
  }
}
```

```typescript
// src/lib/graphql/queries/health.ts
export { HealthCheckDocument as HEALTH_CHECK_QUERY } from '../generated/graphql';
```

**Lesson Learned:**
Understand the tool's workflow before implementing. GraphQL Codegen with TypedDocumentNode uses `.graphql` files, not tagged templates.

---

## Mistake #3: Direct Backend Calls from Browser (CORS Issues)
**Date:** 2026-03-06

**What Happened:**
Frontend was making direct fetch calls to `http://localhost:4000` from browser, causing CORS errors and "Failed to fetch" issues.

**Error:**
```
Failed to fetch
Provisional headers are shown
```

**Root Cause:**
- Called backend directly from browser (client-side)
- Exposed backend URLs in frontend code
- Not production-ready architecture
- CORS issues between localhost:3000 and localhost:4000

**Wrong Approach (Patchwork):**
Tried to fix by:
- Adding CORS headers to backend
- Adding `credentials: 'include'` to fetch
- Restarting backend multiple times

**Proper Solution (Industrial Standard):**
Use Next.js API Route Proxy via rewrites:

```typescript
// next.config.ts
const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:4000/:path*',
      },
    ];
  },
};
```

```env
# .env.local
NEXT_PUBLIC_API_URL=/api
NEXT_PUBLIC_GRAPHQL_URL=/api/graphql
```

**Why This is Better:**
1. No CORS issues - proxy happens server-side
2. Backend URL not exposed to client
3. Works in production without changes
4. Industry-standard Next.js pattern
5. Single source of truth for API routing

**Lesson Learned:**
Never call backend directly from browser in production apps. Always use Next.js API routes or rewrites as proxy. This is the professional, production-ready approach.

---

## Mistake #4: GraphQL Client with Relative URL
**Date:** 2026-03-06

**What Happened:**
After implementing Next.js rewrites, GraphQL client failed because `graphql-request` library requires absolute URLs, but we provided `/api/graphql`.

**Error:**
```
Failed to construct 'URL': Invalid URL
```

**Root Cause:**
- `graphql-request` library needs absolute URLs
- Provided relative URL `/api/graphql` which works for fetch but not for GraphQL client
- Different behavior between browser fetch and graphql-request library

**Proper Solution:**
Construct absolute URL dynamically based on environment:

```typescript
// src/lib/graphql/client.ts
const getGraphQLUrl = () => {
    // In browser, use relative URL that will be proxied
    if (typeof window !== 'undefined') {
        return `${window.location.origin}${env.NEXT_PUBLIC_GRAPHQL_URL}`;
    }
    // On server, use direct backend URL
    return 'http://localhost:4000/graphql';
};

export const graphqlClient = new GraphQLClient(getGraphQLUrl(), {
    credentials: 'include',
    headers: {
        'Content-Type': 'application/json',
    },
});
```

**Why This Works:**
1. Browser: constructs `http://localhost:3000/api/graphql` which gets proxied
2. Server: uses direct backend URL `http://localhost:4000/graphql`
3. No CORS issues in either case
4. Production-ready for any domain

**Lesson Learned:**
Different libraries have different URL requirements. `graphql-request` needs absolute URLs, so construct them dynamically based on environment (browser vs server).

---

## Key Principles to Follow

1. **NO PATCHWORK** - Always implement proper industrial-standard solutions
2. **VERIFY FIRST** - Check package versions, documentation, and compatibility before implementing
3. **ASK WHEN UNCERTAIN** - Better to ask than to implement wrong solution
4. **UNDERSTAND THE TOOL** - Read documentation and understand how tools work before using them
5. **PRODUCTION-READY** - Always think about production deployment, not just local development
6. **PROPER ARCHITECTURE** - Use Next.js features (rewrites, API routes) instead of workarounds
7. **NO MARKDOWN FILES** - Don't create documentation files for every single prompt unless explicitly requested

---

## Current Architecture (Correct Implementation)

### API Layer
```
Browser → Next.js Rewrites → Backend
         (/api/*)          (localhost:4000/*)
```

### GraphQL Flow
```
Component → Hook → Service → GraphQL Client → Next.js Proxy → Backend GraphQL
```

### File Structure
```
src/
├── lib/
│   ├── api-client.ts          # REST API client
│   ├── graphql/
│   │   ├── client.ts          # GraphQL client with dynamic URL
│   │   ├── queries/
│   │   │   ├── health.graphql # GraphQL query definition
│   │   │   └── health.ts      # Export generated document
│   │   └── generated/
│   │       └── graphql.ts     # Auto-generated types
│   └── env.ts                 # Environment validation
├── services/
│   └── health.service.ts      # Business logic
├── hooks/
│   └── use-health-check.ts    # React Query hooks
└── app/
    └── (website)/
        └── health/
            └── page.tsx       # UI component
```

This is the proper, production-ready, industrial-standard architecture.


---

## Mistake #5: Wrong Icon for Google OAuth
**Date:** 2026-03-07

**What Happened:**
Used Chrome icon (`<Chrome />` from lucide-react) instead of proper Google logo for Google OAuth button.

**Root Cause:**
- Quick implementation without attention to branding
- Used generic browser icon instead of official Google branding
- Not following Airbnb-style design reference

**Proper Solution:**
Use official Google logo SVG with proper colors:

```tsx
<svg className="h-5 w-5" viewBox="0 0 24 24">
  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
</svg>
```

**Lesson Learned:**
Pay attention to branding and design details. Use official logos for OAuth providers, not generic icons.

---

## Improvement #1: Airbnb-Style Auth Flow
**Date:** 2026-03-07

**What Was Done:**
Redesigned authentication from separate pages to modal-based multi-step flow following Airbnb's UX pattern.

**Implementation:**
1. Created modal-based auth system using Dialog component
2. Multi-step flow: Email → Password (login) or Registration (signup)
3. URL params to track intent (become-a-host vs regular signup)
4. Proper Google branding
5. Component-based architecture following rulebook

**Architecture:**
```
AuthFlow (main controller)
├── AuthModal (wrapper)
└── Steps
    ├── EmailStep (email entry + mode selection)
    ├── PasswordStep (login)
    └── RegisterStep (signup with all fields)
```

**Key Features:**
- Modal opens from header buttons (Become a host, Log in, Sign up)
- Email-first flow like Airbnb
- Back navigation between steps
- Host intent tracked through flow
- Proper state management with useState
- Form validation with React Hook Form + Zod
- Business logic in hooks (use-auth.ts)

**Files Created:**
- `components/auth/auth-flow.tsx` - Main flow controller
- `components/auth/auth-modal.tsx` - Modal wrapper
- `components/auth/steps/email-step.tsx` - Email entry
- `components/auth/steps/password-step.tsx` - Login password
- `components/auth/steps/register-step.tsx` - Registration form

**Why This is Better:**
1. Better UX - no page navigation, stays in context
2. Follows industry leader (Airbnb) design patterns
3. Tracks user intent (host vs guest)
4. Cleaner component architecture
5. Reusable modal system
6. Professional, production-ready implementation

**Lesson Learned:**
Study successful products (Airbnb) and implement their proven UX patterns. Modal-based auth is better than separate pages for marketplace apps.


---

## Mistake #6: Missing DialogTitle for Accessibility
**Date:** 2026-03-07

**What Happened:**
Created auth modal using Dialog component but didn't include DialogTitle, causing accessibility error for screen readers.

**Error:**
```
`DialogContent` requires a `DialogTitle` for the component to be accessible for screen reader users.
```

**Root Cause:**
- Used custom div for title instead of DialogTitle component
- Didn't follow Radix UI accessibility requirements
- Not following WCAG accessibility standards

**Wrong Implementation:**
```tsx
<DialogContent>
  <div className="py-4 text-center font-semibold">
    {title}
  </div>
</DialogContent>
```

**Proper Solution:**
Always use DialogTitle component from Radix UI for accessibility:

```tsx
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

<DialogContent showCloseButton={false}>
  <DialogTitle className="py-4 text-center font-semibold">
    {title || 'Authentication'}
  </DialogTitle>
</DialogContent>
```

**Why This is Important:**
1. Screen readers need proper semantic HTML
2. WCAG 2.1 compliance requires accessible dialogs
3. Radix UI enforces accessibility best practices
4. Better user experience for all users

**Lesson Learned:**
Always follow UI library accessibility requirements. Use semantic components (DialogTitle, DialogDescription) instead of generic divs for better accessibility.

---

## Backend Confirmation: No Mobile Login
**Date:** 2026-03-07

**Confirmed:**
Backend only supports email/password authentication. No mobile number login exists.

**Backend Login Mutation:**
```graphql
mutation Login($email: String!, $password: String!) {
  login(email: $email, password: $password) {
    success
    message
    data {
      user {
        usr_id
        usr_email
        usr_first_name
        usr_last_name
        roles
        emailVerified
        requiresVerification
      }
    }
  }
}
```

**Available Auth Methods:**
1. Email + Password (implemented)
2. Google OAuth (backend ready, frontend placeholder)

**Not Available:**
- Mobile number login
- SMS verification
- Phone-based authentication

Frontend implementation correctly matches backend capabilities.
