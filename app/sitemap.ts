import type { MetadataRoute } from 'next';
import { cities } from '@/lib/cities';
import { SITE } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE, changeFrequency: 'weekly', priority: 1 },
    ...cities.map((c) => ({
      url: `${SITE}/cities/${c.slug}`,
      changeFrequency: 'monthly' as const,
      priority: c.hidden ? 0.7 : 0.85,
      images: [c.img.replace(/&/g, '&amp;')], // Next writes image URLs raw; escape & for valid XML
    })),
  ];
}
