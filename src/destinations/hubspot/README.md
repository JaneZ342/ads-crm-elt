# HubSpot CRM Integration

Pull landing page tracking and email campaign data from HubSpot CRM daily.

## Files
- `hubspot_upstream.gs` - Email campaign performance snapshot (rolling 8-day window)
- `hubspot_downstream.gs` - UTM-based attribution daily pull (yesterday only)

## Features

### Email Campaign Snapshot (upstream.gs)
- Rolling window: past 8 days (D-8 to D-1)
- Aggregates email campaign stats: sent, delivered, opened, clicked
- Upserts daily snapshot per campaign
- Maps to `hubspot_email_campaign_snapshot` sheet
- utm_source = "hubspot-email"

### UTM Attribution Daily (downstream.gs)
- Pulls yesterday's traffic data (date D-1)
- Breaks down by utm_source and utm_campaign
- Extracts metrics: pageviews, unique visitors, etc.
- Upserts to `hubspot_utm_daily` sheet
- Supports pagination (350 rows per request)

## Configuration

Add this Script Property (Apps Script > Project Settings > Script properties):
- `HUBSPOT_PRIVATE_APP_TOKEN` - Your HubSpot Private App token with analytics read permissions

## Output

Two sheets:
1. `hubspot_email_campaign_snapshot` - Email campaign daily metrics
   - Columns: date, utm_source, utm_campaign, sent, delivered, opened, clicked

2. `hubspot_utm_daily` - Web analytics by UTM
   - Columns: date, utm_source, utm_campaign, pageviews, unique_visitors

## API Documentation
https://developers.hubspot.com/docs/api/overview
