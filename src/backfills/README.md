# Data Backfill Scripts

Handle historical data backfill and missing data supplement.

## Files
- `backfill_reddit.gs` - Reddit ad data backfill
- `backfill_linkedin.gs` - LinkedIn ad data backfill
- `backfill_organic.gs` - Organic traffic data backfill

## Use Cases

1. **Initialization**: Backfill historical data when setting up the pipeline for the first time
2. **Repair**: Fix missing or incorrect data
3. **Update**: Recalculate or adjust historical data

## Execution Methods

Manually run backfill functions in Apps Script editor or execute through specific triggers.

Example:
```javascript
backfillRedditAds('2024-01-01', '2024-01-31');
backfillLinkedInAds('2024-01-01', '2024-01-31');
```
