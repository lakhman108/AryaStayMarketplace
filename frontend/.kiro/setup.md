# Frontend Setup Guide

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Generate GraphQL types
npm run codegen
```

## Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=/api
NEXT_PUBLIC_GRAPHQL_URL=/api/graphql
```

Note: Backend is proxied through Next.js rewrites (no CORS issues, production-ready)

## GraphQL Workflow

1. Create `.graphql` file in `src/lib/graphql/queries/`
2. Run `npm run codegen` to generate types
3. Export the generated document from a `.ts` file
4. Use with TanStack Query hooks

Example:
```graphql
# src/lib/graphql/queries/example.graphql
query Example {
  field
}
```

```typescript
// src/lib/graphql/queries/example.ts
export { ExampleDocument as EXAMPLE_QUERY } from '../generated/graphql';
```
