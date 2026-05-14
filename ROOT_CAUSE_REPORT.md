# Root Cause Report — Luxoria Estates

## RC-1: "Luxury Admin" Redirect Issue

### Symptom
Clicking "Luxury Admin" or any admin link redirects incorrectly.

### Root Cause Chain

1. `luxoria.js` (the build output) contained **two complete copies of all code**:
   - The original monolithic IIFE (`(()=>{var l=...})()`)
   - The esbuild-bundled module code

2. Both copies executed on page load, creating:
   - Two `navigateTo` functions on `window` (last one wins, but listeners capture both)
   - Two DOMContentLoaded listeners (both call `handleRoute` → `navigateTo`)
   - Two hashchange listeners
   - Two copies of the `PROTECTED_PAGES` array
   - Two independent state caches (`cached` variable in different scopes)

3. The old IIFE code's `navigateTo` had a different auth check logic than the new module code's `navigateTo`. Depending on execution order:
   - Sometimes the old version ran (with wrong auth check)
   - Sometimes the new version ran (with correct auth check)
   - Sometimes BOTH ran (double navigation)

### What Was Fixed
- Rebuilt `luxoria.js` cleanly from `src/` modules only
- No more duplicate code execution

---

## RC-2: Property Changes Lost After Reload

### Symptom
Adding, editing, or deleting properties works during the session but reverts on page reload.

### Root Cause Chain

1. `admin.js` calls `addProperty()` → `state/properties.js`
2. `addProperty()` updates in-memory array + localStorage + calls `apiPost()`
3. `apiPost()` calls Netlify function → **function is unavailable** → `fetchWithRetry` throws
4. `apiPost()` catch block calls `simulatePost('properties', data)`
5. `simulatePost()` returns `{success: true, message: "Property added simulated locally."}` — **NO actual Google Sheets update**
6. On page reload:
   - `getProperties()` checks `cached` → null (memory is fresh)
   - Checks `window.__remoteProperties` → null (never fetched because polling found nothing)
   - Falls back to `localProperties` (hardcoded data) → **added property is GONE**

### What Was Fixed
1. `apiPost()` no longer simulates success for `properties` endpoint — returns `{success: false, error: "Server unavailable."}`
2. `getProperties()` now checks localStorage before falling back to hardcoded data
3. `setRemoteProperties()` also persists to localStorage
4. `propertyService.js` checks the API result before calling `syncNow()`

---

## RC-3: Delete/Edit Fails Server-Side

### Symptom
Admin delete/edit shows "success" message but Google Sheets never updates.

### Root Cause Chain

1. Netlify `properties.js` function used `body.id` as sheet row index
2. `deleteDimension` called with `startIndex: body.id, endIndex: body.id + 1`
3. Property IDs are sequential starting from 1, but sheet rows start from index 0 (header) or 1 (data)
4. After any property is added or deleted, IDs no longer match row positions
5. The function deletes/updates the WRONG row or throws an error

### What Was Fixed
- Delete/Edit now iterate through sheet rows to find the one matching the property ID
- Then perform the operation on the correct row index

---

## RC-4: Auth Redirect Loop

### Symptom
Non-admin users clicking admin links get confusing redirects.

### Root Cause Chain

1. `checkAuth()` in `navigateTo()` only checked `isAuthenticated()`
2. Admin page rendered briefly, then `renderAdminDashboard()` redirected to `page-dashboard`
3. After login, user always landed on `page-dashboard` regardless of original intent

### What Was Fixed
1. `requireAuth()` now checks both authentication AND admin role for admin pages
2. `setRedirectIntent()` / `getRedirectIntent()` preserves navigation intent across login
3. Authenticated non-admin users are redirected to `page-dashboard` (no login loop)
4. `navigateTo('page-admin')` now blocks at the routing level, before rendering
