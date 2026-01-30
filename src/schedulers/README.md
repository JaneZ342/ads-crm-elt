# Scheduled Task Management

Manage execution schedules for data collection tasks.

## Files
- `scheduler.gs` - Main scheduling logic

## Configured Tasks

### Daily Tasks
- 9:00 AM: Run complete data sync
  - Google Ads data
  - LinkedIn Ads data
  - Reddit Ads data
  - Organic traffic data

### Hourly Tasks
- Hourly: Sync HubSpot CRM data

## Configuration in Apps Script

1. Open project triggers settings
2. Add new trigger
3. Select the corresponding function
4. Configure time interval and frequency
