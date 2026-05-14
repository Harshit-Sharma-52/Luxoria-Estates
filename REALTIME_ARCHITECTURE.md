# Realtime Architecture — Luxoria Estates

## Overview

Google Sheets is the source of truth. The client uses polling + optimistic updates to stay in sync.

## Data Flow

```
ADMIN CRUD
  │
  ▼
propertyService.js (normalize + validate)
  │
  ├──▶ state/properties.js (optimistic local update)
  │     ├──▶ in-memory cache
  │     └──▶ localStorage persistence
  │
  └──▶ api.js → fetchWithRetry → Netlify Function → Google Sheets API
        │
        ◀── result: { success: true/false }
        │
        └──▶ if success → syncNow() → re-fetch all from Sheets
              └──▶ sheets.js → setRemoteProperties()
                    ├──▶ cache update
                    └──▶ UI re-render (listings, carousel, admin table)

POLLING (every 30s)
  │
  sheets.js → fetchProperties()
    │
    ├──▶ apiGet('properties')
    │     └──▶ Netlify Function → Google Sheets → JSON
    │
    └──▶ setRemoteProperties(data)
          ├──▶ cache update
          └──▶ UI re-render via next component render
```

## Cache Hierarchy

```
1. window.__remoteProperties  (from Google Sheets, most recent)
2. cached variable            (module-level in-memory)
3. localStorage               (survives page reload)
4. propertiesData             (hardcoded fallback, never modified)
```

## Consistency Guarantees

| Operation | Local | Sheets | Persistence |
|-----------|-------|--------|-------------|
| Add property | ✓ Immediate | ✓ Async | ✓ localStorage |
| Edit property | ✓ Immediate | ✓ Async | ✓ localStorage |
| Delete property | ✓ Immediate | ✓ Async | ✓ localStorage |
| Polling update | ✓ Replaces | — | ✓ localStorage |

## Sync Indicator States

| State | Dot | Message | Behavior |
|-------|-----|---------|----------|
| Idle | Gray | "Idle" | — |
| Syncing | Yellow spin | "Syncing..." | During fetch |
| Success | Green | "{n} properties live" | Auto-hide 3s |
| Error | Red | "Sync error — retrying..." | Until next success |
| Polling started | Green | "Auto-refresh 30s" | Shown once at start |

## Error Recovery

```
Netlify Function unavailable
  → apiPost returns {success: false, error: "Server unavailable..."}
  → propertyService skips syncNow()
  → Local state + localStorage keep the change
  → Next successful poll reconciles from Sheets
  → If Sheets wasn't updated, local data survives reload via localStorage
```
