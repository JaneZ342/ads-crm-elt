# Project Setup Guide

This guide explains how to configure the ADS CRM ELT pipeline for your Google Apps Script project.

## Prerequisites
- Google Sheet for data storage
- Access to Apps Script editor (linked to your Sheet)
- API credentials from: Reddit, LinkedIn, and HubSpot

## Step 1: Create Script Properties

Open your Google Apps Script project and go to **Project Settings** > **Script properties**.

Add the following properties based on which platforms you use:

### Reddit Ads
```
REDDIT_CLIENT_ID = your_client_id
REDDIT_CLIENT_SECRET = your_client_secret
REDDIT_REFRESH_TOKEN = your_refresh_token
REDDIT_ACCOUNT_ID = your_account_id
```

### LinkedIn Ads
```
LINKEDIN_CLIENT_ID = your_client_id
LINKEDIN_CLIENT_SECRET = your_client_secret
LINKEDIN_REFRESH_TOKEN = your_refresh_token
LINKEDIN_ACCOUNT_ID = urn:li:sponsoredAccount:123456789
```

### HubSpot
```
HUBSPOT_PRIVATE_APP_TOKEN = your_private_app_token
```

## Step 2: Create Sheet Tabs

In your Google Sheet, create tabs with these exact names (or update in config.gs):
- `Reddit_Raw` - for Reddit ad data
- `LinkedIn_Raw` - for LinkedIn ad data
- `hubspot_email_campaign_snapshot` - for HubSpot email campaign metrics
- `hubspot_utm_daily` - for HubSpot UTM attribution data

## Step 3: Deploy Code

In Apps Script editor:
1. Copy code from src/config/config.gs
2. Copy code from each source platform (src/sources/*/\*.gs)
3. Copy code from destinations (src/destinations/hubspot/\*.gs)
4. Copy utilities as needed

## Step 4: Configure Triggers

Create time-driven triggers for daily runs:

### Reddit Daily Pull
- Function: `runRedditDaily()`
- Trigger: Day timer at 9:00 AM

### LinkedIn Daily Pull
- Function: `runLinkedInDaily()`
- Trigger: Day timer at 9:30 AM (after Reddit)

### HubSpot Email Snapshot
- Function: `runEmailCampaignSnapshotRolling8Days()`
- Trigger: Day timer at 10:00 AM

### HubSpot UTM Daily
- Function: `runYesterdayUtmSourceCampaignDaily()`
- Trigger: Day timer at 10:30 AM

## Step 5: Test

Run each function manually to verify:
1. Data appears in correct sheets
2. No errors in execution logs
3. Script Properties are accessible

## Troubleshooting

**"Missing Script Property" error**
- Check that property names match exactly in Project Settings
- Property names are case-sensitive

**"Sheet not found" error**
- Verify sheet tab names match CONFIG.SHEETS in config.gs
- Sheet names are case-sensitive

**Token refresh errors (LinkedIn)**
- Ensure LINKEDIN_REFRESH_TOKEN is set and valid
- LinkedIn refresh tokens expire after 1 year of inactivity

**HubSpot API errors**
- Verify HUBSPOT_PRIVATE_APP_TOKEN has 'analytics' read scope
- Check token hasn't been revoked in HubSpot settings
