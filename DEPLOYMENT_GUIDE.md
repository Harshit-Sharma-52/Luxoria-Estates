# Deployment Guide — Luxoria Estates

## Prerequisites

- Node.js 18+
- Netlify CLI (`npm i -g netlify-cli`)
- Google Service Account with Sheets API access
- `.env` file with credentials (already configured)

## Environment Variables (.env)

```
USERNAME=luxoria.india
PASSWORD=luxoria@123
GOOGLE_SHEET_ID=1sVfqwY1f2LJZgpMB5VOeBBiboLdZit5aG4nDAoK_CwY
GOOGLE_SERVICE_ACCOUNT_EMAIL=luxoria@realestate-496009.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\n...
```

**Important:** The private key must use `\n` for newlines in the `.env` file. The Netlify function handles `\\n` → `\n` conversion.

## Local Development

```bash
# Install dependencies
npm install

# Build JS bundle (watch mode)
npm run dev:js

# Start Netlify dev server (with functions)
npm run dev
```

## Production Build

```bash
# Build JS bundle (minified)
npm run build

# Deploy to Netlify
npm run deploy
```

## Netlify Configuration (`netlify.toml`)

- **Build command**: `npm run build` (runs esbuild)
- **Functions directory**: `netlify/functions`
- **Publish directory**: `.` (root — serves index.html)
- **SPA redirects**: `/*` → `/index.html` (200)
- **Caching**: images (1 year immutable), JS (1 day)

## Google Sheets Setup

The following tabs must exist in the Google Sheet:
- `Properties` (columns A-N: id, title, location, price, priceLabel, beds, baths, sqft, type, category, tag, features, year, image)
- `Bookings` (columns A-H: timestamp, name, email, phone, type, date, time, notes)
- `Inquiries` (columns A-F: timestamp, propertyId, propertyTitle, name, email, message)
- `Contact` (columns A-G: timestamp, name, email, phone, interest, message, status)
- `Newsletter` (columns A-B: email, timestamp)

The Service Account email must have Editor access to the sheet.

## SPA Routing

Hash-based routing (`#page-home`, `#page-listings`, etc.) handles SPA navigation. The `/*` → `/index.html` redirect ensures direct URL access works in production.

## Post-Deploy Verification

1. Visit `https://[site].netlify.app/` — home page loads with animated loader
2. Navigate to Listings — properties render with images
3. Click "Sign In" → login page
4. Login with credentials → redirected to dashboard (or original intent)
5. Visit admin → property table with CRUD actions
6. Add/edit/delete a property → changes should persist
7. Check Google Sheets → verify changes are synced

## Troubleshooting

| Issue | Likely Cause | Fix |
|-------|-------------|-----|
| Properties not loading | Sheet ID or credentials wrong | Check .env values |
| Login fails | USERNAME/PASSWORD mismatch | Check .env values |
| Images broken | URL format not supported | Use direct image URLs |
| 404 on routes | SPA redirect missing | Check netlify.toml redirects |
| Functions timeout | Sheets API slow | Check Google Cloud quota |
