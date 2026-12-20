import type {MetadataRoute} from 'next';import {cities} from '@/lib/cities';
export default function sitemap():MetadataRoute.Sitemap{const base='https://budgettripguide.com';return [{url:base,changeFrequency:'weekly',priority:1},...cities.map(c=>({url:`${base}/cities/${c.slug}`,changeFrequency:'monthly' as const,priority:.8}))]}
