# LinkedIn Ads Data Source

Extract daily ad spend data from LinkedIn Marketing API for all campaigns.

## Files
- `linkedin.gs` - Main LinkedIn Ads data extraction logic with token refresh

## Features
- Automatic token management (59-day cache + refresh_token flow)
- Retrieve yesterday's campaign metrics
- Extract metrics: impressions, clicks, spend, leads
- Daily pull with 1-day lag (D-1 data)
- Cached token to minimize API calls

## Configuration

Add these Script Properties (Apps Script > Project Settings > Script properties):
- `LINKEDIN_CLIENT_ID` - OAuth application client ID
- `LINKEDIN_CLIENT_SECRET` - OAuth application client secret  
- `LINKEDIN_REFRESH_TOKEN` - Initial refresh token (get via OAuth flow)
- `LINKEDIN_ACCOUNT_ID` - Your LinkedIn ads account URN (format: urn:li:sponsoredAccount:123456789)
- `LINKEDIN_ACCESS_TOKEN` - (auto-cached) Do not set manually
- `LINKEDIN_TOKEN_TIME` - (auto-cached) Do not set manually

## Token Management

LinkedIn access tokens expire in 60 days. This implementation:
1. Checks cached token age on each run
2. Reuses if < 59 days old (avoids unnecessary API calls)
3. Automatically refreshes if expired using refresh_token
4. Stores new token and timestamp in Script Properties

## Output
Writes to `LinkedIn_Raw` sheet with columns: date, campaign_id, campaign_name, impressions, clicks, spend, leads, etc.

## API Documentation
https://docs.microsoft.com/en-us/linkedin/marketing/apis/overview
