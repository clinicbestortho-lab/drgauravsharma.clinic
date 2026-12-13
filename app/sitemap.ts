import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { SURGERIES } from '@/content/surgeries';
import { AREAS_OF_CARE } from '@/content/conditions';
import { REGIONAL_CORRIDORS } from '@/content/regional';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/about',
    '/credentials',
    '/surgeries',
    '/conditions',
    '/clinic',
    '/faq',
    '/videos',
    '/contact',
    '/patient-stories',
    '/privacy',
    '/terms',
    '/consent',
  ];

  // Procedure pages
  SURGERIES.forEach((s) => {
    routes.push(`/surgeries/${s.slug}`);
  });

  // Condition pages
  AREAS_OF_CARE.forEach((c) => {
    routes.push(`/conditions/${c.slug}`);
  });

  // Regional 150km corridor pages
  REGIONAL_CORRIDORS.forEach((r) => {
    routes.push(`/areas-served/${r.slug}`);
  });

  const lastUpdated = new Date('2026-12-14T00:00:00.000Z');

  const entries: MetadataRoute.Sitemap = [];

  // Generate bilingual entries with explicit xhtml:link hreflang alternates
  routes.forEach((route) => {
    const enUrl = `${SITE_URL}${route}`;
    const hiUrl = `${SITE_URL}/hi${route === '' ? '' : route}`;
    const alternates = {
      languages: {
        'en-IN': enUrl,
        'hi-IN': hiUrl,
        'x-default': enUrl,
      },
    };

    entries.push({
      url: enUrl,
      lastModified: lastUpdated,
      changeFrequency: route === '' ? 'daily' : 'weekly',
      priority: route === '' ? 1.0 : route.startsWith('/surgeries/') ? 0.9 : 0.8,
      alternates,
    });

    entries.push({
      url: hiUrl,
      lastModified: lastUpdated,
      changeFrequency: route === '' ? 'daily' : 'weekly',
      priority: route === '' ? 0.9 : route.startsWith('/surgeries/') ? 0.85 : 0.75,
      alternates,
    });
  });

  return entries;
}
