import type { MetadataRoute } from 'next';

const BASE_URL = 'https://www.troxellendeavors.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE_URL}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${BASE_URL}/work`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/hire`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/consulting`, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
