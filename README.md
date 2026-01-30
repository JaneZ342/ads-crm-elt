# Ads CRM ELT Pipeline

Automated daily extraction of ad spend data from Reddit and LinkedIn Ads, combined with HubSpot CRM tracking data for unified funnel analysis.

## Overview

This project implements a lightweight ELT pipeline in Google Apps Script that:
- Pulls yesterday's ad metrics from Reddit and LinkedIn (daily at 9-9:30 AM)
- Extracts HubSpot email campaign and web traffic attribution data (daily at 10-10:30 AM)
- Stores all raw data in Google Sheet tabs for BI analysis
- Enables cross-platform funnel and ROAS calculations

## Project Structure

```
src/
├── sources/              # Data sources (various platform APIs)
│   ├── google-ads/       # Google Ads API
│   ├── linkedin-ads/     # LinkedIn Ads API
│   ├── reddit-ads/       # Reddit Ads API
│   └── organic/          # Organic traffic data
├── destinations/         # Data targets
│   └── hubspot/          # HubSpot CRM integration
├── utils/                # Utility functions
├── schedulers/           # Scheduled tasks
└── backfills/            # Data backfill scripts
tests/                    # Test files
docs/                     # Documentation
```

## File Mapping

| Original File | Current Location | Function |
|---------|--------|------|
| config.gs | src/config/ | Central configuration, sheet mappings, helper functions |
| reddit.gs | src/sources/reddit-ads/ | Reddit daily ad metrics pull |
| linkedin.gs | src/sources/linkedin-ads/ | LinkedIn daily ad metrics pull |
| hubspot_upstream.gs | src/destinations/hubspot/ | HubSpot email campaign snapshot (8-day rolling) |
| hubspot_downstream.gs | src/destinations/hubspot/ | HubSpot UTM-based web traffic daily |

## Quick Start

1. **Prerequisites**
   - Google Sheet 
   - Reddit Ads API credentials (client ID, secret, refresh token, account ID)
   - LinkedIn Marketing API credentials (client ID, secret, refresh token, account URN)
   - HubSpot Private App token

2. **Deploy to Google Apps Script**
   - Open Apps Script in your Google Sheet
   - Create script files matching the structure in src/
   - Copy code into each file

3. **Configure Script Properties**
   - Go to Project Settings > Script properties
   - Add all required credentials (see docs/SETUP.md for details)

4. **Create Sheet Tabs**
   - Reddit_Raw
   - LinkedIn_Raw
   - hubspot_email_campaign_snapshot
   - hubspot_utm_daily

5. **Set Triggers**
   - 9:00 AM: runRedditDaily()
   - 9:30 AM: runLinkedInDaily()
   - 10:00 AM: runEmailCampaignSnapshotRolling8Days()
   - 10:30 AM: runYesterdayUtmSourceCampaignDaily()

## API Credentials

Requires tokens from:
- **Reddit**: Client ID, Client Secret, Refresh Token, Account ID
- **LinkedIn**: Client ID, Client Secret, Refresh Token, Account URN
- **HubSpot**: Private App Token

See [docs/SETUP.md](docs/SETUP.md) for detailed credential setup instructions.

## Data Output

All raw data is collected in Google Sheet with daily snapshots:
- **Reddit_Raw**: Yesterday's Reddit campaigns metrics
- **LinkedIn_Raw**: Yesterday's LinkedIn campaigns metrics
- **hubspot_email_campaign_snapshot**: 8-day rolling email campaign performance
- **hubspot_utm_daily**: Yesterday's web traffic by utm_source + utm_campaign

Use these sheets for BI dashboards and funnel analysis.

## Documentation

- [ARCHITECTURE.md](docs/ARCHITECTURE.md) - System design and data flow
- [SETUP.md](docs/SETUP.md) - Detailed setup and configuration guide

## License

MIT
