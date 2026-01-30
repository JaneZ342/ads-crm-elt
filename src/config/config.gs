/**
 * Central configuration for ADS CRM ELT Pipeline
 * 
 * This config manages:
 * - Sheet names for raw data storage
 * - Platform-specific configurations
 * - Utility functions for accessing Script Properties
 */

var CONFIG = {
  // Sheet names for raw data from different platforms
  SHEETS: {
    REDDIT: 'Reddit_Raw',
    LINKEDIN: 'LinkedIn_Raw',
    HUBSPOT_EMAIL_SNAPSHOT: 'hubspot_email_campaign_snapshot',
    HUBSPOT_UTM_DAILY: 'hubspot_utm_daily'
  },

  // Platform-specific configurations
  PLATFORMS: {
    REDDIT: {
      // Script Properties required:
      // - REDDIT_CLIENT_ID
      // - REDDIT_CLIENT_SECRET
      // - REDDIT_REFRESH_TOKEN
      // - REDDIT_ACCOUNT_ID
      ACCOUNT_ID_PROP: 'REDDIT_ACCOUNT_ID'
    },
    LINKEDIN: {
      // Script Properties required:
      // - LINKEDIN_CLIENT_ID
      // - LINKEDIN_CLIENT_SECRET
      // - LINKEDIN_REFRESH_TOKEN
      // - LINKEDIN_ACCOUNT_ID (format: urn:li:sponsoredAccount:xxx)
      // - LINKEDIN_ACCESS_TOKEN (cached, auto-refreshed)
      // - LINKEDIN_TOKEN_TIME (cached timestamp)
      ACCOUNT_ID_PROP: 'LINKEDIN_ACCOUNT_ID'
    },
    HUBSPOT: {
      // Script Properties required:
      // - HUBSPOT_PRIVATE_APP_TOKEN
      TOKEN_PROP: 'HUBSPOT_PRIVATE_APP_TOKEN'
    }
  }
};

/**
 * Get value from Script Properties
 * Usage: var token = getProp('REDDIT_CLIENT_ID');
 */
function getProp(key) {
  return PropertiesService.getScriptProperties().getProperty(key);
}

/**
 * Set value in Script Properties (usually for debugging/manual updates)
 * Usage: setProp('REDDIT_CLIENT_ID', 'xxx');
 */
function setProp(key, value) {
  PropertiesService.getScriptProperties().setProperty(key, value);
}
