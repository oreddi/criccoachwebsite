import type { MetadataRoute } from 'next';

const SITE = 'https://criccoachwebsite.vercel.app';
const UPDATED = new Date('2026-12-16');

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/support', '/privacy', '/terms'].map((path) => ({ url: `${SITE}${path}`, lastModified: UPDATED }));
}
