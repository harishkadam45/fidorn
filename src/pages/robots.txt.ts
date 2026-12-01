import type { APIRoute } from 'astro';
import { SITE } from '@/config/site';

/**
 * robots.txt — open to search engines AND AI answer engines (GEO/AEO).
 * Being crawlable by AI assistants is what lets them cite Fidorn in answers.
 * To opt out of AI *training* only, change `Allow` to `Disallow` for
 * GPTBot, Google-Extended, Applebot-Extended and CCBot.
 */
const AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Amazonbot',
  'Meta-ExternalAgent',
  'DuckAssistBot',
  'MistralAI-User',
  'CCBot',
];

export const GET: APIRoute = () => {
  const body = [
    '# Fidorn — robots.txt',
    'User-agent: *',
    'Allow: /',
    'Disallow: /404/',
    '',
    '# AI search & answer engines',
    ...AI_BOTS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
    `Sitemap: ${SITE.url}/sitemap-index.xml`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
