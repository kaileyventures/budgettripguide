import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache';

// R2 incremental cache is what makes daily ISR revalidation work on
// Cloudflare: pages regenerate at most once a day, updates sync daily.
export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
});
