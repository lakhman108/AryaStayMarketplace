# Favicon Update Instructions

The favicon has been updated to use the orange/brown Arya Stay icon for better visibility.

## To See the New Favicon

Browsers aggressively cache favicons. To see the updated orange icon:

### Method 1: Hard Refresh
- **Mac**: `Cmd + Shift + R`
- **Windows/Linux**: `Ctrl + Shift + R`

### Method 2: Clear Browser Cache
1. Open browser DevTools (F12)
2. Right-click the refresh button
3. Select "Empty Cache and Hard Reload"

### Method 3: Clear Site Data
1. Open DevTools (F12)
2. Go to Application tab
3. Click "Clear site data" for localhost:3000
4. Refresh the page

### Method 4: Incognito/Private Window
Open the site in a new incognito/private window to bypass cache

### Method 5: Close and Reopen Browser
Completely close the browser and reopen it

## Technical Details

The favicon is now served through:
- `/icon` route (Next.js App Router icon handler)
- `/apple-icon` route (for iOS devices)
- Static files in `/public` folder as fallback

All use the orange/brown color (#D06F34) for proper visibility.

## Verification

Once cache is cleared, you should see:
- Orange house icon with heart in browser tab
- Good contrast against light browser UI
- Same icon in bookmarks and mobile home screen
