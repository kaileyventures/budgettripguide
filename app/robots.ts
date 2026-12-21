import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/seo';

// Search and AI answer crawlers are welcome on every public page.
// Only the JSON APIs are off limits. Naming the AI bots explicitly,
// because several of them read their own group before the * group.
const AI_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-User', 'Claude-SearchBot',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended', 'Meta-ExternalAgent',
  'Amazonbot', 'cohere-ai', 'CCBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      { userAgent: AI_BOTS, allow: '/', disallow: '/api/' },
    ],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
