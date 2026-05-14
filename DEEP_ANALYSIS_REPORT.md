# Deep Analysis Report — Luxoria Estates

## Architecture Overview

Luxoria Estates is a Vanilla JS SPA with Google Sheets as the database layer via Netlify Functions. The frontend uses esbuild to bundle 30+ ES modules into a single `luxoria.js`.

### Layer Architecture

```
index.html (SPA shell, 12 pages, 4 modals)
  └── luxoria.js (esbuild bundle of src/ modules)
        ├── config/index.js         (constants)
        ├── services/               (API, Auth, Sheets sync, Loader)
        ├── state/                  (Properties, Auth, User, Enquiries)
        ├── components/             (Loader, Particles, Nav, Carousel, Modal, Sync)
        ├── pages/                  (All page renderers)
        ├── utils/                  (DOM, Format, Images)
        └── data/                   (Hardcoded fallback data)
```

### Server Layer

```
netlify/functions/
  ├── google-sheets.js  (JWT auth + Sheets API v4 wrapper)
  ├── auth.js           (POST /auth — credential check)
  ├── properties.js     (GET /properties — read; POST — add/edit/delete)
  ├── contact.js        (POST /contact — append to sheet)
  ├── booking.js        (POST /booking — append to sheet)
  ├── inquiry.js        (POST /inquiry — append to sheet)
  └── newsletter.js     (POST /newsletter — check dup + append)
```

### Data Flow

```
Client Action → api.js → Netlify Function → Google Sheets API v4
                                    ↕
                         Polling every 30s
                                    ↕
                         sheets.js → state/properties.js → UI re-render
```

## Critical Issues Detected

### 1. Dual Code Execution (CRITICAL)
- `luxoria.js` contained BOTH old monolithic IIFE code AND new bundled module code
- Result: duplicate `navigateTo`, duplicate event listeners, conflicting state management
- All routing, rendering, and event issues trace back to this

### 2. Routing Auth Bypass
- `navigateTo` only checked `isAuthenticated()`, NOT `isAdmin()`
- Non-admin users could briefly see the admin dashboard before redirect
- Redirect intent was not preserved across login → users always landed on page-dashboard

### 3. CRUD Data Loss on Reload
- `apiPost` for properties silently fell through to `simulatePost()` on network failure
- `simulatePost()` returned success without updating Google Sheets
- `getProperties()` never checked localStorage for persisted data
- After reload, added/edited/deleted properties reverted to hardcoded data

### 4. Netlify Function Row Addressing Bug
- Delete/Edit used `body.id` as Google Sheets row index
- Property IDs do NOT correspond to sheet row indices
- After any add or delete, IDs and row positions diverge completely

### 5. Image System Fragmentation
- Two utility files with different `getImageUrl` implementations
- One returned fallback, one returned null → inconsistent rendering

## Non-Critical Observations

- All inline onclick handlers reference functions exposed via `window.*`
- Hardcoded data arrays are properly separated in `src/data/`
- Polling architecture is sound but caching layer was incomplete
- CSS is a single file (3.5K+ lines) with dark luxury theme — no changes needed
