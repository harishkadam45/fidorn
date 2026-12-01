import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, absoluteUrl } from '@/config/site';
import { SOLUTIONS } from '@/data/solutions';
import { GENERAL_FAQS } from '@/data/faqs';
import { PLATFORM_FEATURES } from '@/data/features';
import { INTEGRATION_CATEGORIES, INTEGRATIONS } from '@/data/integrations';

/** /llms-full.txt — the site's key facts and content as one Markdown file for LLMs. */
export const GET: APIRoute = async () => {
  const posts = await getCollection('blog', ({ data }) => !data.draft);

  const sections = [
    `# ${SITE.name} — full reference\n\n> ${SITE.definition}\n\nWebsite: ${SITE.url}\nContact: ${SITE.salesEmail}`,
    `## Platform capabilities\n\n${PLATFORM_FEATURES.map((f) => `- **${f.title}:** ${f.body}`).join('\n')}`,
    ...SOLUTIONS.map(
      (s) => `## ${s.name}\n\nURL: ${absoluteUrl(`/solutions/${s.slug}/`)}\n\n${s.answer}\n\n### Capabilities\n${s.capabilities
        .map((c) => `- **${c.title}:** ${c.body}`)
        .join('\n')}\n\n### FAQ\n${s.faqs.map((f) => `**Q: ${f.q}**\nA: ${f.a}`).join('\n\n')}`,
    ),
    `## Integrations\n\n${INTEGRATION_CATEGORIES.map(
      (c) => `- **${c}:** ${INTEGRATIONS.filter((i) => i.category === c).map((i) => i.name).join(', ')}`,
    ).join('\n')}`,
    `## General FAQ\n\n${GENERAL_FAQS.map((f) => `**Q: ${f.q}**\nA: ${f.a}`).join('\n\n')}`,
    ...posts.map((p) => `## Article: ${p.data.title}\n\nURL: ${absoluteUrl(`/blog/${p.id}/`)}\n\n${p.data.summary}\n\n${p.body ?? ''}`),
  ];

  return new Response(sections.join('\n\n---\n\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
