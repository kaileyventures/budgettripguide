import type { MetadataRoute } from 'next';
import icon192 from '../assets/icon-192.png';
import icon512 from '../assets/icon-512.png';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BudgetTripGuide',
    short_name: 'BudgetTripGuide',
    description: 'Budget travel planner for India and the world.',
    start_url: '/',
    display: 'standalone',
    background_color: '#171a21',
    theme_color: '#1d2735',
    icons: [
      { src: icon192.src, sizes: '192x192', type: 'image/png' },
      { src: icon512.src, sizes: '512x512', type: 'image/png' },
    ],
  };
}
