# Luxoria Estates — Fix Report

## Issues Found & Fixed

### 1. Routing System
- **Issue:** Dashboard/admin actions incorrectly redirected to `#page-booking`; hash routing didn't trigger page renders on `hashchange`
- **Fix:** Centralized router with `PAGE_RENDER_MAP` registry; proper auth check in `checkAuth()`; `handleRoute()` called on both DOMContentLoaded and hashchange; all navigation paths validated

### 2. Carousel `require()` Bug
- **Issue:** `src/components/carousel.js` used `require('../pages/listings.js')` which fails with ESM bundling (esbuild)
- **Fix:** Replaced with proper ESM import from `property-modal.js`: `import { openPropertyDetail } from './property-modal.js'`

### 3. Image Pipeline (Critical)
- **Issue:** All properties had `image: null`; `src/utils/images.js` had working utilities but were never imported/used anywhere; all cards used gradient placeholder divs
- **Fix:** 
  - Created `src/utils/imageUtils.js` with `createPropertyImageHTML()`, `getImageUrl()`, image validation, lazy loading, error fallback
  - Added real Pexels image URLs to all 12 properties in `src/data/properties.js`
  - Updated `carousel.js`, `listings.js`, `saved.js`, `property-modal.js` to render actual images with fallbacks

### 4. Admin CRUD (Critical)
- **Issue:** Edit button in admin table called read-only `openPropertyDetail()`; delete didn't exist; no featured toggle; add property didn't sync to server
- **Fix:** 
  - `adminEditProperty(id)` opens pre-filled add form with edit mode
  - `adminDeleteProperty(id)` with confirmation dialog
  - `adminToggleFeatured(id)` toggles featured/standard tag
  - Admin table now shows image thumbnails

### 5. Dashboard Actions
- **Issue:** "Reply"/"View" buttons in dashboard table both navigated to `page-booking` regardless of type
- **Fix:** Enquiry entries now call `viewEnquiryDetail()` showing full enquiry in modal; consultation entries navigate to booking page

### 6. Google Sheets Sync
- **Issue:** No server-side CRUD operations; Netlify properties function was GET-only
- **Fix:** 
  - Updated `netlify/functions/properties.js` to handle POST with `action: 'add'|'edit'|'delete'`
  - Client-side `addProperty()`, `removeProperty()` now push changes to server
  - Created `src/services/propertyService.js` with full CRUD + sync

### 7. Data Conflicts
- **Issue:** Local hardcoded properties conflicted with remote Google Sheets data; no merge strategy
- **Fix:** Remote data is primary source; local data is fallback only; IDs auto-generated from max; normalization layer in `propertyService.js`

### 8. Auth & Login
- **Issue:** `handleLogin()` was not exposed to window; `handleNavLogin()` was undefined; login page inline onclick called undefined function
- **Fix:** Exposed `window.handleLogin` from login.js; added `window.handleNavLogin` to nav.js

### 9. API Layer
- **Issue:** No retry logic; timeout issues; poor error recovery
- **Fix:** Added `fetchWithRetry()` with configurable retries/delay; abort controller with 10s timeout; graceful degradation to offline simulation mode

### 10. SPA Redirect
- **Issue:** Netlify `netlify.toml` had no SPA redirect rules
- **Fix:** Added `[[redirects]]` from `/*` to `/index.html` with 200 status

## Files Modified/Created

| File | Action |
|------|--------|
| `src/app.js` | Rewrote routing with page registry |
| `src/components/carousel.js` | Fixed `require()` bug, added images |
| `src/components/nav.js` | Added `handleNavLogin` |
| `src/components/property-modal.js` | Added image rendering |
| `src/pages/listings.js` | Added image rendering |
| `src/pages/saved.js` | Added image rendering |
| `src/pages/admin.js` | Added edit/delete/toggle/thumbnails |
| `src/pages/dashboard.js` | Fixed enquiry actions |
| `src/pages/login.js` | Exposed `handleLogin` to window |
| `src/services/api.js` | Added retry/timeout |
| `src/services/propertyService.js` | NEW: Centralized property service |
| `src/utils/imageUtils.js` | NEW: Image utilities |
| `src/data/properties.js` | Added real image URLs |
| `src/state/properties.js` | Added server sync |
| `netlify/functions/properties.js` | Added CRUD support (POST) |
| `netlify/functions/google-sheets.js` | Exported `getSheet` |
| `netlify.toml` | Added SPA redirect rules |
| `index.html` | Added form fields for admin edit |
| `luxoria.js` | Rebuilt from source |
