import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Property Haven',
    short_name: 'Property Haven',
    description: 'Retail shops, dedicated food court floor, and luxury studios at Property Haven, Alpha 2, Greater Noida.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A1826',
    theme_color: '#0A1826',
    icons: [
      {
        src: '/images/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml'
      }
    ]
  };
}
