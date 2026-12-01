import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, absoluteUrl } from '@/config/site';
import { SOLUTIONS } from '@/data/solutions';

/**
 * /llms.txt — the emerging standard (llmstxt.org) that gives LLMs a concise,
 * Markdown map of the site. Core GEO (Generative Engine Optimization) asset.
 */
export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  const body = `# ${SITE.name}

> ${SITE.definition}

${SITE.name} connects to a company's ERP, banks, billing, payroll and spreadsheets (read-only by default), builds a unified finance data model, and uses AI to automate financial reporting, reconciliations, anomaly detection and audit preparation. Every AI output is reviewed and approved by the customer's finance team, and every reported number is traceable to its source transactions and documents.

Audience: CFOs, financial controllers, FP&A teams, accountants and external auditors at growing and mid-sized companies.

## Product
- [Platform overview](${absoluteUrl('/platform/')}): Capabilities, before/after comparison and how Fidorn works
- [Integrations](${absoluteUrl('/integrations/')}): Systems Fidorn connects to
- [Security & trust](${absoluteUrl('/security/')}): Encryption, access control, logging and AI data use

## Solutions
${SOLUTIONS.map((s) => `- [${s.name}](${absoluteUrl(`/solutions/${s.slug}/`)}): ${s.headline}`).join('\n')}

## Resources
${posts.map((p) => `- [${p.data.title}](${absoluteUrl(`/blog/${p.id}/`)}): ${p.data.description}`).join('\n')}

## Company
- [About](${absoluteUrl('/about/')}): Mission and values
- [FAQ](${absoluteUrl('/faq/')}): Answers to common questions
- [Book a demo](${absoluteUrl('/contact/')}): Contact sales (${SITE.salesEmail})

## Optional
- [Full content for LLMs](${absoluteUrl('/llms-full.txt')}): All key page content in one Markdown file
- [Sitemap](${absoluteUrl('/sitemap-index.xml')})
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
