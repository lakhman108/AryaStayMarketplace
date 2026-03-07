# Occupancy Step - Debugging Guide

## Issue

When clicking "Next" on the Occupancy step (Step 7), the page doesn't progress to the next step (Chapter Stand Out).

## What I've Verified

### Frontend ✅
- Occupancy page exists and is correctly implemented
- Calls `useSaveListingStep` hook with `ListingStep.Occupancy`
- No payload required (it's a simple marker step)
- Error handling added to display any errors
- TypeScript: No errors

### Backend ✅
- `saveListingStep` mutation handles OCCUPANCY case (line 149-151)
- Simply calls `markStepCompleted(propertyId, step)`
- No data validation required
- Returns proper response structure with `next_step`
- Console.log statements removed (following .kiro rules)

### Next Step ✅
- `chapter-stand-out` page exists
- Properly implemented as a chapter marker
- Should be the next step after OCCUPANCY

## Possible Causes

1. **Authentication Issue**
   - Bearer token might be expired
   - Token not being sent with request
   
2. **Database Issue**
   - Property steps not initialized properly
   - OCCUPANCY step already marked as complete
   
3. **Response Handling Issue**
   - Mutation succeeds but response structure doesn't match
   - Redirect logic not triggering

## How to Debug

### Step 1: Check Browser Console
1. Open Developer Tools (F12)
2. Go to Console tab
3. Click "Next" button
4. Look for any JavaScript errors

### Step 2: Check Network Tab
1. Open Developer Tools (F12)
2. Go to Network tab
3. Filter by "graphql" or "XHR"
4. Click "Next" button
5. Look for the `saveListingStep` request
6. Check the response:
   ```json
   {
     "data": {
       "saveListingStep": {
         "success": true,
         "message": "Step saved successfully",
         "data": {
           "pro_id": 9,
           "completed_steps": ["CHAPTER_ABOUT_YOUR_PLACE", "STRUCTURE", ...],
           "next_step": "CHAPTER_STAND_OUT",
           "pro_status": "draft"
         }
       }
     }
   }
   ```

### Step 3: Check if Error is Displayed
- After clicking "Next", check if a red error alert appears on the page
- If yes, read the error message

### Step 4: Check Backend Logs
1. Open terminal where backend is running
2. Click "Next" button
3. Look for any error messages or stack traces

### Step 5: Check Database
Run this query to see the current state:
```sql
SELECT * FROM property_listing_steps WHERE pls_pro_id = 9;
```

Check if:
- All 16 steps are initialized
- OCCUPANCY step exists
- Which steps are marked as completed

## Expected Behavior

When you click "Next":
1. Frontend calls `saveListingStep` mutation with:
   ```typescript
   {
     propertyId: 9,
     step: "OCCUPANCY"
   }
   ```

2. Backend:
   - Verifies authentication
   - Verifies property belongs to user
   - Marks OCCUPANCY step as completed
   - Returns next step: "CHAPTER_STAND_OUT"

3. Frontend:
   - Receives response
   - Converts "CHAPTER_STAND_OUT" to "chapter-stand-out"
   - Redirects to `/become-a-host/9/chapter-stand-out`

## Quick Fix to Try

If the issue persists, try manually navigating to the next step:
```
http://localhost:3000/become-a-host/9/chapter-stand-out
```

If this works, the issue is with the redirect logic.
If this doesn't work, the issue is with routing or the page itself.

## Code Changes Made

1. Added error display to occupancy page
2. Removed console.log from backend (following .kiro rules)
3. Verified all TypeScript types are correct

## Next Steps

Please check the browser console and network tab, then share:
1. Any error messages in console
2. The response from the saveListingStep request
3. Whether an error alert appears on the page

This will help me identify the exact issue and provide a proper fix.
