import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/*?concern=*'],
      },
      {
        userAgent: [
          'Googlebot',
          'Bingbot',
          'Applebot',
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'ClaudeBot',
          'Claude-SearchBot',
          'Claude-User',
          'PerplexityBot',
          'Perplexity-User',
          'Google-Extended',
          'Google-CloudVertexBot',
          'Applebot-Extended',
          'CCBot',
          'Bytespider',
        ],
        allow: '/',
        disallow: ['/api/', '/*?concern=*'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
