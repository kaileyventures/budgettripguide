import { defineCloudflareConfig } from '@opennextjs/cloudflare';

// No R2: free Cloudflare deploy, no card. Pages are static; daily
// travel updates load client-side from /api/updates (cached 1 day).
export default defineCloudflareConfig({});
