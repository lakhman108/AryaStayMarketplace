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
