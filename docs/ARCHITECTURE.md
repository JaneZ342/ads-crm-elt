# System Architecture

## Data Flow Overview

Daily automated collection from three main sources into Google Sheet:

```
Reddit Ads (9 AM)      → Reddit_Raw
LinkedIn Ads (9:30 AM) → LinkedIn_Raw
HubSpot Email (10 AM)  → hubspot_email_campaign_snapshot
HubSpot UTM (10:30 AM) → hubspot_utm_daily
                         │
                         ▼
                   BI & Analytics
               (Cross-platform funnel)
```

## Execution Schedule

- **9:00 AM** - runRedditDaily()
- **9:30 AM** - runLinkedInDaily()
- **10:00 AM** - runEmailCampaignSnapshotRolling8Days()
- **10:30 AM** - runYesterdayUtmSourceCampaignDaily()

Staggered 30-minute intervals prevent simultaneous API calls and sheet conflicts.

## Data Sources

### 1. Reddit Ads (src/sources/reddit-ads/)
- **Function**: runRedditDaily()
- **Frequency**: Daily 9 AM
- **Data**: Yesterday metrics (impressions, clicks, spend)
- **Output**: Reddit_Raw sheet
- **Auth**: OAuth 2.0 refresh token flow
- **Config**: REDDIT_CLIENT_ID, REDDIT_CLIENT_SECRET, REDDIT_REFRESH_TOKEN, REDDIT_ACCOUNT_ID

### 2. LinkedIn Ads (src/sources/linkedin-ads/)
- **Function**: runLinkedInDaily()
- **Frequency**: Daily 9:30 AM
- **Data**: Yesterday metrics (impressions, clicks, spend, leads)
- **Output**: LinkedIn_Raw sheet
- **Auth**: OAuth 2.0 with smart token caching (59-day TTL)
- **Config**: LINKEDIN_CLIENT_ID, LINKEDIN_CLIENT_SECRET, LINKEDIN_REFRESH_TOKEN, LINKEDIN_ACCOUNT_ID
- **Special**: Auto-caches tokens, refreshes only when expired

### 3. Organic Traffic (src/sources/organic/)
- **Status**: Placeholder module
- **Use**: GA4, Search Console, or custom organic sources
- **Note**: Add custom implementation per your data source

## Data Destinations

### HubSpot CRM (src/destinations/hubspot/)

#### Email Campaign Snapshot (hubspot_upstream.gs)
- **Function**: runEmailCampaignSnapshotRolling8Days()
- **Frequency**: Daily 10 AM
- **Window**: 8-day rolling (D-8 to D-1)
- **Output**: hubspot_email_campaign_snapshot sheet
- **Data**: Email campaign metrics (sent, delivered, opened, clicked)
- **UTM Mapping**: utm_source="hubspot-email", utm_campaign=campaign_name

#### UTM Attribution Daily (hubspot_downstream.gs)
- **Function**: runYesterdayUtmSourceCampaignDaily()
- **Frequency**: Daily 10:30 AM
- **Window**: Yesterday only (D-1)
- **Output**: hubspot_utm_daily sheet
- **Data**: Web traffic by utm_source + utm_campaign
- **Pagination**: 350 rows per page (handles multiple pages automatically)

Both require: HUBSPOT_PRIVATE_APP_TOKEN

## Configuration Module (src/config/)

**File**: config.gs
- Centralized sheet name mappings
- Platform-specific settings
- Helper functions: getProp(), setProp()
- Manages Script Properties access

## Data Format

All platforms output consistent format:
- **date**: YYYY-MM-DD (yesterday's data)
- **utm_source**: Platform identifier
- **utm_campaign**: Campaign name/ID
- **[metrics]**: Platform-specific metrics

Enables easy joins for cross-platform funnel analysis.

## Error Handling

Each function includes:
- Missing property validation
- Sheet existence checks
- API error logging
- Graceful failure without blocking other tasks

## Next Steps

After raw data collection in Google Sheet:
1. Join across platforms by date + utm_source + utm_campaign
2. Calculate unified metrics: ROAS, CAC, conversion rates
3. Build dashboards for cross-channel attribution
4. Analyze funnel from impression to conversion
