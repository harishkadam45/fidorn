/**
 * JSON-LD builders (schema.org). Structured data is the main lever for
 * rich results (SEO) and for AI answer engines / LLM crawlers (AEO & GEO)
 * to understand who Fidorn is and what each page answers.
 */
import { SITE, absoluteUrl } from '@/config/site';
import type { Faq } from '@/data/faqs';

const ORG_ID = `${SITE.url}/#organization`;
const SITE_ID = `${SITE.url}/#website`;
const PRODUCT_ID = `${SITE.url}/#software`;

export type JsonLd = Record<string, unknown>;

export const organizationSchema = (): JsonLd => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
  logo: { '@type': 'ImageObject', url: absoluteUrl('/logo.png'), width: 512, height: 512 },
  description: SITE.definition,
  foundingDate: SITE.foundingYear,
  email: SITE.email,
  sameAs: Object.values(SITE.social),
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'sales', email: SITE.salesEmail, availableLanguage: ['English'] },
  ],
  knowsAbout: [
    'Financial reporting',
    'Financial close',
    'Account reconciliation',
    'Audit readiness',
    'Finance data integration',
    'FP&A',
    'Artificial intelligence in finance',
  ],
});

export const websiteSchema = (): JsonLd => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: SITE.url,
  name: SITE.name,
  description: SITE.description,
  inLanguage: SITE.lang,
  publisher: { '@id': ORG_ID },
});

export const softwareSchema = (): JsonLd => ({
  '@type': 'SoftwareApplication',
  '@id': PRODUCT_ID,
  name: SITE.name,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Financial reporting and audit-readiness software',
  operatingSystem: 'Web',
  url: SITE.url,
  description: SITE.definition,
  publisher: { '@id': ORG_ID },
  featureList: [
    'Automated financial reporting',
    'AI-drafted variance commentary',
    'ERP, bank and spreadsheet integration',
    'Automated reconciliations',
    'Anomaly detection',
    'Number-to-source audit trail',
    'Auditor workspace',
  ],
  offers: {
    '@type': 'Offer',
    url: absoluteUrl('/contact/'),
    availability: 'https://schema.org/InStock',
    description: 'Custom pricing — contact sales for a quote.',
  },
});

export const webPageSchema = (opts: {
  url: string;
  title: string;
  description: string;
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'FAQPage' | 'CollectionPage';
}): JsonLd => ({
  '@type': opts.type ?? 'WebPage',
  '@id': `${opts.url}#webpage`,
  url: opts.url,
  name: opts.title,
  description: opts.description,
  inLanguage: SITE.lang,
  isPartOf: { '@id': SITE_ID },
  about: { '@id': ORG_ID },
  // Tells voice assistants / answer engines which parts are the direct answer.
  speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-speakable]'] },
});

export const breadcrumbSchema = (items: { name: string; url: string }[]): JsonLd => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: item.url,
  })),
});

export const faqSchema = (faqs: Faq[]): JsonLd => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const howToSchema = (name: string, steps: { title: string; body: string }[]): JsonLd => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.body })),
});

export const articleSchema = (opts: {
  url: string;
  title: string;
  description: string;
  datePublished: Date;
  dateModified?: Date;
  author: string;
  image?: string;
}): JsonLd => ({
  '@type': 'BlogPosting',
  '@id': `${opts.url}#article`,
  mainEntityOfPage: opts.url,
  headline: opts.title,
  description: opts.description,
  datePublished: opts.datePublished.toISOString(),
  dateModified: (opts.dateModified ?? opts.datePublished).toISOString(),
  author: { '@type': 'Organization', name: opts.author, url: SITE.url },
  publisher: { '@id': ORG_ID },
  image: opts.image ?? absoluteUrl(SITE.ogImage),
  inLanguage: SITE.lang,
});

/** Wrap a list of nodes into one @graph document. */
export const graph = (nodes: JsonLd[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
