# Login Redirect Fix - Host Onboarding Flow

## Problem
After login, users with the 'host' role were being redirected to `/dashboard/profile` instead of the host onboarding flow at `/become-a-host`.

## Solution
Updated the login redirect logic to check user roles and redirect accordingly:

### Changes Made

#### 1. Updated `useLogin` Hook (`hooks/use-auth.ts`)
```typescript
// After successful login, check if user is a host
const userRoles = data.login.data.user.roles || [];
const isHost = userRoles.includes('host');

if (isHost) {
  router.push('/become-a-host');  // Host onboarding
} else {
  router.push('/dashboard');       // Regular dashboard
}
```

#### 2. Updated `useVerifyEmail` Hook (`hooks/use-auth.ts`)
```typescript
// After email verification, check if user is a host
const userRoles = data.verifyEmail.data?.user?.roles || [];
const isHost = userRoles.includes('host');

if (isHost) {
  router.push('/become-a-host');
} else {
  router.push('/dashboard');
}
```

#### 3. Updated `useGoogleAuth` Hook (`hooks/use-auth.ts`)
```typescript
// After Google OAuth, check if user is a host
const userRoles = data.googleAuth.data.user.roles || [];
const isHost = userRoles.includes('host');

if (isHost) {
  router.push('/become-a-host');
} else {
  router.push('/dashboard');
}
```

#### 4. Added "Switch to Host" Button (`app/(dashboard)/dashboard/profile/page.tsx`)
```typescript
{user.roles?.includes('host') && (
  <Button
    variant="outline"
    onClick={() => router.push('/become-a-host')}
    className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white"
  >
    Switch to Host
  </Button>
)}
```

## User Flow After Login

### For Host Users:
```
Login → Check roles → Has 'host' role
    ↓
Redirect to /become-a-host
    ↓
Check: Has draft property?
    ├─ YES → Resume at last incomplete step
    └─ NO → Show "Get Started" page
            ↓
        Click "Get started" → Create draft
            ↓
        Begin 16-step onboarding flow
```

### For Regular Users:
```
Login → Check roles → No 'host' role
    ↓
Redirect to /dashboard
    ↓
Show dashboard/profile page
```

### For Users with Both Roles:
```
Login → Check roles → Has 'host' role
    ↓
Redirect to /become-a-host (host takes priority)
    ↓
User can navigate back to dashboard via:
    - Close button (X) in header
    - Logo click
    - "Switch to Host" button on profile
```

## Benefits

1. **Automatic Host Onboarding**: Hosts are immediately directed to list their property
2. **Smart Resume**: If host has existing draft, they continue where they left off
3. **Easy Switching**: "Switch to Host" button on profile for quick access
4. **Consistent Experience**: All login methods (email, Google OAuth, verification) follow same logic

## Testing Checklist

- [x] Login with host role redirects to `/become-a-host`
- [x] Login with user role redirects to `/dashboard`
- [x] Email verification redirects correctly based on role
- [x] Google OAuth redirects correctly based on role
- [x] "Switch to Host" button appears for hosts on profile page
- [x] "Switch to Host" button navigates to `/become-a-host`
- [ ] Test with existing draft property (should resume)
- [ ] Test with no properties (should show get started)
- [ ] Test navigation between host and dashboard views

## Notes

- Host role takes priority in redirect logic
- The `/become-a-host` page handles checking for existing drafts
- Users can always navigate back to dashboard using header buttons
- The "Switch to Host" button only appears if user has host role
