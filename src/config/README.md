# Config Module

Central configuration for the entire ADS CRM ELT pipeline.

## File
- `config.gs` - Main configuration with sheet mappings, platform constants, and utility functions

## Configuration Object

```javascript
CONFIG = {
  SHEETS: {
    REDDIT: 'Reddit_Raw',
    LINKEDIN: 'LinkedIn_Raw',
    HUBSPOT_EMAIL_SNAPSHOT: 'hubspot_email_campaign_snapshot',
    HUBSPOT_UTM_DAILY: 'hubspot_utm_daily'
  },
  PLATFORMS: {
    REDDIT: { ACCOUNT_ID_PROP: 'REDDIT_ACCOUNT_ID' },
    LINKEDIN: { ACCOUNT_ID_PROP: 'LINKEDIN_ACCOUNT_ID' },
    HUBSPOT: { TOKEN_PROP: 'HUBSPOT_PRIVATE_APP_TOKEN' }
  }
}
```

## Helper Functions

### getProp(key)
Retrieves Script Property value by key name.

```javascript
const token = getProp('REDDIT_CLIENT_ID');
```

### setProp(key, value)
Sets Script Property value (for debugging/manual updates).

```javascript
setProp('REDDIT_CLIENT_ID', 'xyz');
```

## Required Script Properties

These must be set in Apps Script > Project Settings > Script properties:

### Reddit
- `REDDIT_CLIENT_ID`
- `REDDIT_CLIENT_SECRET`
- `REDDIT_REFRESH_TOKEN`
- `REDDIT_ACCOUNT_ID`

### LinkedIn
- `LINKEDIN_CLIENT_ID`
- `LINKEDIN_CLIENT_SECRET`
- `LINKEDIN_REFRESH_TOKEN`
- `LINKEDIN_ACCOUNT_ID` (format: urn:li:sponsoredAccount:123456789)

### HubSpot
- `HUBSPOT_PRIVATE_APP_TOKEN`

### Auto-Cached (do not set manually)
- `LINKEDIN_ACCESS_TOKEN` - Automatically cached by linkedin.gs
- `LINKEDIN_TOKEN_TIME` - Timestamp of cached token

## Usage

Import and use in other modules:
```javascript
// Access sheet names
var sheet = ss.getSheetByName(CONFIG.SHEETS.REDDIT);

// Get credentials
var token = getProp('HUBSPOT_PRIVATE_APP_TOKEN');

// Check platform config
var accountIdProp = CONFIG.PLATFORMS.LINKEDIN.ACCOUNT_ID_PROP;
```

## Notes

- Do not commit actual credentials to Git
- Use `.env.example` as template for documentation
- All property names are case-sensitive
- Sheet names must match exactly in Google Sheet
