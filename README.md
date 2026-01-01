# Focus Ghost - Chrome Extension

A Chrome Browser Extension (Manifest V3) that helps you stay focused by tracking time spent on distracting websites.

## Phase 1 Features

- Detects when you're on distracting websites (twitter.com, x.com)
- Starts a timer when a distraction site is detected
- Logs a message to the console after 10 seconds

## How to Load the Extension in Chrome

1. **Open Chrome Extensions Page:**
   - Open Google Chrome
   - Navigate to `chrome://extensions/` in the address bar
   - OR go to Menu (three dots) → Extensions → Manage Extensions

2. **Enable Developer Mode:**
   - Toggle the "Developer mode" switch in the top-right corner of the extensions page

3. **Load the Extension:**
   - Click the "Load unpacked" button
   - Navigate to and select the folder: `/Users/kehindeonifade/Desktop/Focus ghost`
   - Click "Select" or "Open"

4. **Verify Installation:**
   - You should see "Focus Ghost" appear in your extensions list
   - The extension is now active!

## Testing the Extension

1. **Open Chrome DevTools Console:**
   - Open any website
   - Press `F12` or right-click → Inspect
   - Go to the "Console" tab

2. **View Service Worker Console (for background.js logs):**
   - Go to `chrome://extensions/`
   - Find "Focus Ghost" in your extensions list
   - Click "service worker" (or "Inspect views: background page" for older versions)
   - This opens the service worker console where you'll see the background.js logs

3. **Test the Extension:**
   - Navigate to `twitter.com` or `x.com`
   - Within 10 seconds, you should see in the service worker console:
     - `Started tracking twitter.com (tab [number])` or similar
   - After 10 seconds, you should see:
     - `GHOST SUMMONED on twitter.com` or `GHOST SUMMONED on x.com`

4. **Test Tab Switching:**
   - Navigate to a distracting site (starts timer)
   - Switch to a different tab (timer should stop)
   - Switch back (timer should restart)

## File Structure

```
Focus ghost/
├── manifest.json      # Extension configuration
├── background.js      # Service worker that tracks distracting sites
├── content.js         # Content script (minimal for Phase 1)
└── README.md          # This file
```

## Notes

- The timer resets every time you switch tabs or reload the page
- Currently tracks: twitter.com and x.com
- Timer duration is set to 10 seconds for testing (can be easily changed in background.js)

