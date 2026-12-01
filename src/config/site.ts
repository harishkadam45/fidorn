/**
 * Single source of truth for brand, contact and navigation data.
 * Everything SEO-related (meta, JSON-LD, llms.txt) reads from here.
 *
 * TODO(client): confirm contact details, social links and founding year before launch.
 */
export const SITE = {
  name: 'Fidorn',
  legalName: 'Fidorn',
  url: (import.meta.env.SITE as string | undefined)?.replace(/\/$/, '') ?? 'https://www.fidorn.com',
  tagline: 'AI for finance teams',
  title: 'Fidorn — AI Financial Reporting & Audit-Readiness Platform',
  description:
    'Fidorn is an AI platform for finance teams that connects your ERP, banks and spreadsheets, automates financial reporting and keeps every number audit-ready.',
  /** One-sentence definition used by answer engines (AEO/GEO). Keep it factual. */
  definition:
    'Fidorn is an AI-powered finance platform that helps finance teams produce financial reports faster, connect data from different systems and stay audit-ready.',
  locale: 'en_US',
  lang: 'en',
  themeColor: '#0e0d0c',
  ogImage: '/og/og-default.png',
  email: 'hello@fidorn.com',
  salesEmail: 'sales@fidorn.com',
  foundingYear: '2025',
  social: {
    linkedin: 'https://www.linkedin.com/company/fidorn',
    x: 'https://x.com/fidorn',
  },
} as const;

export type NavItem = { label: string; href: string; description?: string };

export const NAV: (NavItem & { children?: NavItem[] })[] = [
  { label: 'Platform', href: '/platform/' },
  {
    label: 'Solutions',
    href: '/solutions/',
    children: [
      {
        label: 'Financial Reporting',
        href: '/solutions/financial-reporting/',
        description: 'Board packs and management reports in hours',
      },
      {
        label: 'Data Integration',
        href: '/solutions/data-integration/',
        description: 'One source of truth across ERP, banks and sheets',
      },
      {
        label: 'Audit Readiness',
        href: '/solutions/audit-readiness/',
        description: 'Every number traceable to its source',
      },
      {
        label: 'Month-End Close',
        href: '/solutions/month-end-close/',
        description: 'Reconcile, review and close faster',
      },
    ],
  },
  { label: 'Integrations', href: '/integrations/' },
  { label: 'Security', href: '/security/' },
  { label: 'Resources', href: '/blog/' },
  { label: 'About', href: '/about/' },
];

export const FOOTER_NAV: { title: string; links: NavItem[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Platform overview', href: '/platform/' },
      { label: 'Integrations', href: '/integrations/' },
      { label: 'Security & trust', href: '/security/' },
      { label: 'Book a demo', href: '/contact/' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Financial reporting', href: '/solutions/financial-reporting/' },
      { label: 'Data integration', href: '/solutions/data-integration/' },
      { label: 'Audit readiness', href: '/solutions/audit-readiness/' },
      { label: 'Month-end close', href: '/solutions/month-end-close/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Fidorn', href: '/about/' },
      { label: 'Resources', href: '/blog/' },
      { label: 'FAQ', href: '/faq/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy policy', href: '/legal/privacy/' },
      { label: 'Terms of service', href: '/legal/terms/' },
      { label: 'Sitemap', href: '/sitemap-index.xml' },
    ],
  },
];

export const absoluteUrl = (path = '/') => new URL(path, SITE.url + '/').toString();
