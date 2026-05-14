# Google Sheets Setup Guide

## Sheet Structure

The platform uses a single Google Sheets workbook with multiple sheets (tabs):

### 1. `Properties` Sheet
Column layout (A through N):

| Col | Header        | Example                        |
|-----|---------------|--------------------------------|
| A   | id            | 2                              |
| B   | title         | Villa Azure                    |
| C   | location      | French Riviera, France         |
| D   | price         | 8900000                        |
| E   | pricelabel    | $8.9M                          |
| F   | beds          | 6                              |
| G   | baths         | 5                              |
| H   | sqft          | 5800                           |
| I   | type          | sale                           |
| J   | category      | luxury                         |
| K   | tag           | featured                       |
| L   | features      | Beach Access, Infinity Pool... |
| M   | year          | 2024                           |
| N   | image         | https://images.pexels.com/...  |

### 2. `Inquiries` Sheet
| Col | Header    | Example                                  |
|-----|-----------|------------------------------------------|
| A   | timestamp | 2026-05-12T10:30:00.000Z                 |
| B   | propertyId| 1                                        |
| C   | title     | Skyline Penthouse                        |
| D   | name      | Rajesh Sharma                            |
| E   | email     | rajesh@example.com                       |
| F   | message   | Interested in a private viewing...        |

### 3. `Bookings` Sheet
| Col | Header      | Example                       |
|-----|-------------|-------------------------------|
| A   | timestamp   | 2026-05-12T10:30:00.000Z      |
| B   | name        | John Doe                      |
| C   | email       | john@example.com              |
| D   | phone       | +1-555-0123                   |
| E   | type        | Property Purchase             |
| F   | date        | 15/5/2026                     |
| G   | time        | 10:00 AM                      |
| H   | notes       | Looking for 5BR+ penthouses   |

### 4. `Contact` Sheet
| Col | Header      | Example                       |
|-----|-------------|-------------------------------|
| A   | timestamp   | 2026-05-12T10:30:00.000Z      |
| B   | name        | Jane Smith                    |
| C   | email       | jane@example.com              |
| D   | phone       | +44-20-1234-5678              |
| E   | interest    | Buying a Property             |
| F   | message     | I am interested in...         |
| G   | status      | New                           |

### 5. `Newsletter` Sheet
| Col | Header      | Example                       |
|-----|-------------|-------------------------------|
| A   | email       | subscriber@example.com        |
| B   | timestamp   | 2026-05-12T10:30:00.000Z      |

## Environment Variables (.env)

```
USERNAME=luxoria.india
PASSWORD=luxoria@123
GOOGLE_SHEET_ID=1sVfqwY1f2LJZgpMB5VOeBBiboLdZit5aG4nDAoK_CwY
GOOGLE_SERVICE_ACCOUNT_EMAIL=luxoria@realestate-496009.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC9FaX8...\n-----END PRIVATE KEY-----"
```

## Service Account Setup

1. Go to https://console.cloud.google.com/
2. Select project `realestate-496009`
3. IAM & Admin > Service Accounts
4. Create service account or use existing `luxoria@realestate-496009.iam.gserviceaccount.com`
5. Generate JSON key, extract `client_email` and `private_key`
6. Share your Google Sheet with the service account email (Editor access)
7. Add the key to `.env` as `GOOGLE_PRIVATE_KEY` (with literal `\n` for newlines)

## Notes

- First row of each sheet MUST be headers (will be used as property keys)
- Image column accepts any public image URL (Pexels, Unsplash, etc.)
- Google Drive image URLs are auto-converted to direct view links
- The system polls every 30 seconds for changes
- Add/edit/delete operations are pushed to sheets in real-time
