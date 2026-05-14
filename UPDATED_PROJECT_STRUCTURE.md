# Updated Project Structure — Luxoria Estates

_Generated: May 12, 2026_

```
luxoria-estates/
├── .env                                    # Environment secrets
├── .gitignore
├── index.html                              # SPA shell — 12 pages, 5 modals
├── luxoria.js                              # BUILT from src/ (62.7KB minified)
├── luxoria.css                             # All styles — dark luxury theme
├── package.json                            # esbuild build scripts
├── netlify.toml                            # Netlify config + redirects + caching
│
├── src/                                    # MODULAR SOURCE CODE
│   ├── app.js                              # ENTRY POINT — routing, init, window exports
│   │
│   ├── config/
│   │   └── index.js                        # Constants, API config, credentials
│   │
│   ├── services/
│   │   ├── api.js                          # HTTP client (fetch, retry, throttle, offline sim)
│   │   ├── auth.js                         # Login/logout, session management
│   │   ├── sheets.js                       # Google Sheets sync engine (polling, listeners)
│   │   ├── loader.js                       # Remote properties loader
│   │   └── propertyService.js              # Centralized CRUD + normalize + search + sort
│   │
│   ├── state/
│   │   ├── auth.js                         # Auth state (user, session, redirect intent)
│   │   ├── properties.js                   # Property cache (remote + local + localStorage)
│   │   ├── user.js                         # User data (saved, consultations, views)
│   │   └── enquiries.js                    # Enquiry data store
│   │
│   ├── utils/
│   │   ├── dom.js                          # DOM helpers + toast notifications
│   │   ├── format.js                       # Currency, date, slug, pluralize
│   │   ├── images.js                       # Legacy (deprecated, kept for reference)
│   │   └── imageUtils.js                   # Image validation, fallback, lazy, skeleton
│   │
│   ├── components/
│   │   ├── loader.js                       # Loading screen animation
│   │   ├── particles.js                    # Hero particle effects
│   │   ├── nav.js                          # Auth-aware nav, scroll, mobile menu
│   │   ├── carousel.js                     # 3D featured properties carousel
│   │   ├── property-modal.js               # Property detail modal + inquiry form
│   │   ├── sync-indicator.js               # Live sync status dot
│   │   ├── reveal.js                       # Scroll reveal IntersectionObserver
│   │   └── stats.js                        # Animated stat counters
│   │
│   ├── pages/
│   │   ├── home.js                         # Landing page (hero stats, AI recs)
│   │   ├── listings.js                     # Property grid (filter, paginate)
│   │   ├── about.js                        # Company story + stats
│   │   ├── services.js                     # Services grid
│   │   ├── agents.js                       # Agent profiles
│   │   ├── projects.js                     # Development showcase
│   │   ├── blog.js                         # Insights/articles
│   │   ├── contact.js                      # Contact form + newsletter
│   │   ├── booking.js                      # Consultation calendar
│   │   ├── dashboard.js                    # User dashboard (saved, enquiries)
│   │   ├── admin.js                        # Admin dashboard (CRUD, reports, toasts)
│   │   ├── saved.js                        # Saved/favorited properties
│   │   └── login.js                        # Login handler + redirect intent
│   │
│   └── data/
│       ├── properties.js                   # 12 fallback properties
│       ├── services.js                     # 6 services
│       ├── agents.js                       # 3 agents
│       ├── blog.js                         # 6 blog posts
│       └── projects.js                     # 3 development projects
│
├── netlify/
│   └── functions/
│       ├── google-sheets.js                # JWT auth + Sheets API v4 wrapper
│       ├── auth.js                         # POST /auth — credential validation
│       ├── properties.js                   # GET/POST — CRUD with row-finding
│       ├── contact.js                      # POST /contact
│       ├── booking.js                      # POST /booking
│       ├── inquiry.js                      # POST /inquiry
│       └── newsletter.js                   # POST /newsletter
│
├── images/                                 # Static assets
└── .netlify/                               # Auto-generated CLI state
```

## Key Improvements Summary

| Area | Before | After |
|------|--------|-------|
| **Build output** | Contained duplicate old + new code | Clean single bundle |
| **Auth routing** | Only checked isAuthenticated() | Checks admin role + redirect intent |
| **Data persistence** | In-memory only | localStorage + remote + fallback |
| **CRUD sync** | Silent simulatePost swallowed failures | Proper error propagation + toast |
| **Netlify functions** | Delete/Edit used ID as row index | Finds row by ID in sheet |
| **User feedback** | alert() for everything | Toast notifications |
| **Image utils** | Two conflicting files | Single consolidated file |
| **Performance** | Blocking remote fetch on init | Non-blocking with lazy UI refresh |
