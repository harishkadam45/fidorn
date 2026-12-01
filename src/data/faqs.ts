export type Faq = { q: string; a: string };

/**
 * General FAQs — rendered on /faq/ and the homepage, and emitted as FAQPage
 * JSON-LD. Answers are written answer-first (AEO): the first sentence fully
 * answers the question so AI assistants and featured snippets can quote it.
 */
export const GENERAL_FAQS: Faq[] = [
  {
    q: 'What is Fidorn?',
    a: 'Fidorn is an AI-powered finance platform that helps finance teams produce financial reports faster, connect data from different systems and stay audit-ready. It sits on top of your existing ERP, banks and spreadsheets rather than replacing them.',
  },
  {
    q: 'Who is Fidorn built for?',
    a: 'Fidorn is built for CFOs, financial controllers, FP&A teams and accountants at growing and mid-sized companies — especially teams that report across multiple systems or entities and want to reduce manual spreadsheet work.',
  },
  {
    q: 'How does Fidorn use AI?',
    a: 'Fidorn uses AI to suggest account mappings, match and reconcile transactions, detect anomalies and draft report commentary. The AI never changes your source figures, and every AI suggestion is reviewed and approved by a person on your team.',
  },
  {
    q: 'Does Fidorn replace our ERP or accounting system?',
    a: 'No. Your ERP remains the system of record. Fidorn connects to it with read-only access and adds reporting, reconciliation and audit-readiness workflows on top.',
  },
  {
    q: 'How long does it take to get started?',
    a: 'Most teams connect their first data sources and see their first automated report within the first weeks of onboarding. Timelines depend on the number of systems and entities; the Fidorn team supports setup.',
  },
  {
    q: 'Is our financial data secure?',
    a: 'Yes. Fidorn encrypts data in transit and at rest, uses role-based access control and single sign-on, and logs every action. See the security page for details of our controls and compliance programme.',
  },
  {
    q: 'How is Fidorn priced?',
    a: 'Fidorn is priced per organisation based on the number of entities and connected systems. Book a demo and we will share a quote that fits your team.',
  },
];
