# Reddit Ads Data Source

Extract daily ad spend data from Reddit Ads API for all campaigns.

## Files
- `reddit.gs` - Main Reddit Ads data extraction logic
- `backfill_reddit.gs` - Historical data backfill (in backfills/)

## Features
- Retrieve yesterday's campaign metrics using UTC date range
- Extract metrics: impressions, clicks, spend
- Daily pull with 1-day lag (D-1 data)
- Automatic token refresh via refresh_token flow

## Configuration

Add these Script Properties (Apps Script > Project Settings > Script properties):
- `REDDIT_CLIENT_ID` - OAuth client ID
- `REDDIT_CLIENT_SECRET` - OAuth client secret
- `REDDIT_REFRESH_TOKEN` - Refresh token for long-lived access
- `REDDIT_ACCOUNT_ID` - Your Reddit ads account ID

## Output
Writes to `Redis_Raw` sheet with columns: date, campaign_id, campaign_name, impressions, clicks, spend, etc.

## API Documentation
https://www.reddit.com/dev/api/
