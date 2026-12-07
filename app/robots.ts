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
          'GPTBot',
          'ClaudeBot',
          'Claude-SearchBot',
          'Claude-User',
          'PerplexityBot',
          'Perplexity-User',
          'Google-Extended',
          'OAI-SearchBot',
          'anthropic-ai',
          'ChatGPT-User',
          'Applebot-Extended',
          'Bytespider',
          'CCBot',
        ],
        allow: '/',
        disallow: ['/api/', '/*?concern=*'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
