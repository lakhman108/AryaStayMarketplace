# Cookie Authentication Fix

## Problem
GraphQL requests were failing with `ERR_EMPTY_RESPONSE` because authentication cookies were not being sent with requests. This happened because:

1. The GraphQL client was constructing absolute URLs (`http://localhost:3000/api/graphql`) which bypassed the Next.js proxy
2. The backend CORS configuration wasn't handling proxied requests without an `origin` header
3. Cookies weren't being forwarded through the proxy chain

## Root Cause
```typescript
// BEFORE (WRONG):
const getGraphQLUrl = () => {
    if (typeof window !== 'undefined') {
        return `${window.location.origin}${env.NEXT_PUBLIC_GRAPHQL_URL}`;
        // This creates: http://localhost:3000/api/graphql
        // Which makes a direct request, bypassing Next.js proxy
    }
    return 'http://localhost:4000/graphql';
};
```

## Solution

### 1. Fixed GraphQL Client (`frontend/src/lib/graphql/client.ts`)
Changed to use relative URLs that go through Next.js proxy:

```typescript
// AFTER (CORRECT):
const getGraphQLUrl = () => {
  if (typeof window !== 'undefined') {
    return env.NEXT_PUBLIC_GRAPHQL_URL;  // Returns: /api/graphql
    // This is a relative URL that Next.js will proxy to backend
  }
  return 'http://localhost:4000/graphql';
};
```

### 2. Updated Backend CORS (`backend/index.js`)
Added handling for proxied requests without origin header:

```javascript
// Handle requests with origin header (direct requests)
if (origin && allowedOrigins.includes(origin)) {
  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Cookie');
}
// Handle proxied requests without origin header (from Next.js)
else if (!origin && config.nodeEnv === 'development') {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Cookie');
}
```

## How It Works Now

### Request Flow:
```
Browser → Next.js Frontend (localhost:3000)
    ↓
    Makes request to: /api/graphql (relative URL)
    ↓
Next.js Proxy (next.config.ts rewrites)
    ↓
    Forwards to: http://localhost:4000/graphql
    ↓
    Includes cookies from browser
    ↓
Backend (localhost:4000)
    ↓
    Receives cookies
    ↓
    Authenticates user
    ↓
    Returns data
```

### Key Points:
1. **Relative URLs**: Frontend uses `/api/graphql` (relative)
2. **Next.js Proxy**: Rewrites `/api/*` to `http://localhost:4000/*`
3. **Credentials**: `credentials: 'include'` ensures cookies are sent
4. **CORS**: Backend allows requests without origin header in development

## Configuration Files

### Frontend `.env.local`:
```env
NEXT_PUBLIC_GRAPHQL_URL=/api/graphql
```

### Frontend `next.config.ts`:
```typescript
async rewrites() {
  return [
    {
      source: '/api/:path*',
      destination: 'http://localhost:4000/:path*',
    },
  ];
}
```

### Frontend `lib/graphql/client.ts`:
```typescript
export const graphqlClient = new GraphQLClient(getGraphQLUrl(), {
  credentials: 'include',  // Send cookies
  headers: {
    'Content-Type': 'application/json',
  },
});
```

## Why This Fix Works

### Before (Broken):
- Browser makes request to: `http://localhost:3000/api/graphql`
- This is treated as a direct request to Next.js
- Next.js proxies to backend but cookies might not be forwarded correctly
- Backend sees no origin header and rejects request

### After (Fixed):
- Browser makes request to: `/api/graphql` (relative)
- Next.js automatically proxies to: `http://localhost:4000/graphql`
- Cookies are included via `credentials: 'include'`
- Backend accepts proxied requests without origin header in development
- Authentication works correctly

## Testing Checklist

- [x] GraphQL client uses relative URL
- [x] Backend accepts proxied requests
- [x] Cookies are included in requests
- [ ] Login works and sets cookies
- [ ] Authenticated requests work (getMe, createPropertyDraft, etc.)
- [ ] Logout clears cookies
- [ ] Token refresh works
- [ ] All GraphQL mutations work with authentication

## Important Notes

1. **Production**: In production, you'll need to update the backend CORS configuration to handle your production domain
2. **Cookies**: Make sure cookies are set with proper `httpOnly`, `secure`, and `sameSite` attributes
3. **Proxy**: The Next.js proxy only works in development. In production, you'll need a proper reverse proxy (nginx, etc.)
4. **HTTPS**: In production, use HTTPS for secure cookie transmission

## Debugging Tips

If authentication still fails:

1. **Check cookies in browser DevTools**:
   - Application → Cookies → localhost:3000
   - Should see `accessToken` and `refreshToken`

2. **Check Network tab**:
   - Request URL should be: `/api/graphql` (relative)
   - Request Headers should include: `Cookie: accessToken=...`

3. **Check backend logs**:
   - Should see incoming requests with cookies
   - Should see successful authentication

4. **Verify environment variables**:
   ```bash
   # Frontend
   echo $NEXT_PUBLIC_GRAPHQL_URL  # Should be: /api/graphql
   
   # Backend
   echo $JWT_SECRET  # Should be set
   ```

## Related Files

- `frontend/src/lib/graphql/client.ts` - GraphQL client configuration
- `frontend/src/lib/api-client.ts` - REST API client (also uses credentials: 'include')
- `frontend/next.config.ts` - Next.js proxy configuration
- `backend/index.js` - Backend CORS and cookie configuration
- `backend/helpers/cookieHelper.js` - Cookie management utilities
