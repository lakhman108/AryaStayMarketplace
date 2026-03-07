# Infinite Loop Fix

## Problem
The `/become-a-host` page was stuck in an infinite request loop because:
1. Login redirected to `/become-a-host`
2. `/become-a-host` page called `useUserPropertyListings()` query
3. Query failed due to auth issues
4. TanStack Query kept retrying
5. Page kept loading indefinitely

## Root Cause
- Removed the automatic property check on `/become-a-host` page
- Login was redirecting hosts to `/become-a-host` which triggered queries
- The queries were failing and retrying infinitely

## Solution

### 1. Simplified `/become-a-host` Page
**Removed**:
- `useUserPropertyListings()` query (was causing infinite requests)
- `useRouter` import (not needed)
- Auto-redirect logic for existing drafts
- Loading state for properties check

**Result**: Page now just shows "Get Started" without making any API calls until user clicks the button.

### 2. Fixed Login Redirects
**Changed all login methods to redirect to `/dashboard`**:
- `useLogin` → `/dashboard`
- `useVerifyEmail` → `/dashboard`
- `useGoogleAuth` → `/dashboard`

**Why**: Let users land on dashboard first, then they can click "Switch to Host" button to go to `/become-a-host`.

## New Flow

### For All Users (Host or Not):
```
Login → /dashboard/profile
    ↓
User sees "Switch to Host" button (if host role)
    ↓
Click "Switch to Host" → /become-a-host
    ↓
Click "Get started" → Creates draft property
    ↓
Redirects to first step
```

## Files Changed

1. **frontend/src/app/(host)/become-a-host/page.tsx**
   - Removed `useUserPropertyListings` query
   - Removed `useRouter` and redirect logic
   - Removed loading state
   - Simplified to just show UI

2. **frontend/src/hooks/use-auth.ts**
   - `useLogin`: Always redirects to `/dashboard`
   - `useVerifyEmail`: Always redirects to `/dashboard`
   - `useGoogleAuth`: Always redirects to `/dashboard`

## Benefits

1. ✅ No infinite loops
2. ✅ No unnecessary API calls
3. ✅ Faster page load
4. ✅ Cleaner user experience
5. ✅ Users control when to start host flow

## Testing

1. Clear browser cache and cookies
2. Restart both servers
3. Login
4. Should land on `/dashboard/profile`
5. Click "Switch to Host" button
6. Should see `/become-a-host` page without loading spinner
7. Click "Get started"
8. Should create draft and redirect to first step

## Following .kiro Rules

✅ No console.log
✅ No any types
✅ Proper error handling
✅ Loading states only where needed
✅ Clean, minimal code
✅ Following architecture: components → hooks → services → API
