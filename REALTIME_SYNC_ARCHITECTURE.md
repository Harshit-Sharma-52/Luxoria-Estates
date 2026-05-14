# Realtime Sync Architecture

## Overview

The system uses a **polling + optimistic update** architecture to keep the website in sync with Google Sheets.

```
┌─────────────────────────────────────────────────────────┐
│                    Browser (Client)                      │
│                                                         │
│  ┌──────────┐    ┌──────────────┐    ┌───────────────┐  │
│  │  Admin    │    │  Pages/UI    │    │  Sync         │  │
│  │  CRUD     │───▶│  (listings,  │    │  Indicator    │  │
│  │  Actions  │    │   dashboard) │    │  (bottom-right)│  │
│  └────┬─────┘    └──────┬───────┘    └──────┬────────┘  │
│       │                 │                   │           │
│       ▼                 ▼                   ▼           │
│  ┌──────────────────────────────────────────────────┐   │
│  │           propertyService.js                      │   │
│  │  ┌───────────┐  ┌──────────┐  ┌──────────────┐   │   │
│  │  │ normalize  │  │ CRUD ops │  │ search/sort  │   │   │
│  │  └───────────┘  └────┬─────┘  └──────────────┘   │   │
│  └──────────────────────┼────────────────────────────┘   │
│                         │                                │
│           ┌─────────────┴─────────────┐                  │
│           │           api.js          │                  │
│           │  retry · timeout · cache  │                  │
│           └─────────────┬─────────────┘                  │
│                         │                                │
│           ┌─────────────┴─────────────┐                  │
│           │        sheets.js          │                  │
│           │   30s poll · listeners    │                  │
│           └─────────────┬─────────────┘                  │
└─────────────────────────┼────────────────────────────────┘
                          │ HTTP (fetch)
                          ▼
┌─────────────────────────────────────────────────────────┐
│              Netlify Functions (Server)                  │
│                                                         │
│  ┌──────────────┐   ┌────────────────────────────┐      │
│  │ GET /properties│  │ POST /properties           │      │
│  │ Read sheet     │  │ Actions: add/edit/delete   │      │
│  │ Parse rows     │  │ Write to Google Sheets     │      │
│  └──────┬───────┘   └──────────┬─────────────────┘      │
│         │                      │                         │
│         └──────────┬───────────┘                         │
│                    ▼                                     │
│         ┌──────────────────────┐                         │
│         │  google-sheets.js    │                         │
│         │  JWT Auth · Sheets   │                         │
│         │  API v4              │                         │
│         └──────────┬───────────┘                         │
└────────────────────┼─────────────────────────────────────┘
                     │ Google Sheets API v4
                     ▼
         ┌──────────────────────┐
         │   Google Sheets       │
         │   (Primary Database)  │
         └──────────────────────┘
```

## Sync Flow

### Polling (Server → Client)
1. `startPolling(30000)` called on page load
2. Every 30s, `fetchProperties()` calls `apiGet('properties')`
3. Server reads from Google Sheets, parses to JSON
4. Client calls `setRemoteProperties()` → updates global cache
5. UI components re-read from cache on next render
6. Sync indicator shows status

### Optimistic Updates (Client → Server)
1. Admin creates/edits/deletes a property
2. Local cache updated immediately (optimistic)
3. API call sent to server in background
4. On next poll, changes confirmed from Google Sheets
5. If server sync fails, local changes still visible

### Cache Strategy
- **Memory cache:** `cached` variable in `state/properties.js`
- **localStorage cache:** `luxoria_cache_properties` with 15s TTL
- **Remote flag:** `window.__remoteProperties` for remote data
- **Fallback:** Local `propertiesData` if both caches empty

## Data Flow for CRUD

### Add Property
```
Admin form → addNewProperty(e) → addProperty(prop)
  → Local cache updated immediately
  → apiPost('properties', { action: 'add', ... })
  → Google Sheets row appended
  → Next poll: full sync confirmed
```

### Edit Property
```
Admin table → adminEditProperty(id) → form pre-filled
  → Submit: state update via updateProperty(id, updates)
  → apiPost('properties', { action: 'edit', ... })
  → Google Sheets row updated
```

### Delete Property
```
Admin table → adminDeleteProperty(id) → confirm()
  → removeProperty(id)
  → apiPost('properties', { action: 'delete', id })
  → Google Sheets row deleted
  → Dashboard re-renders immediately
```

## Sync Indicator

Located bottom-right of viewport:
- **Green dot + "Synced"** — idle/success
- **Spinning dot + "Syncing..."** — in progress
- **Red dot + "Sync error"** — error (auto-retry)
- Auto-hides after 3s on success
