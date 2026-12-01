import type { Faq } from './faqs';

export type Solution = {
  slug: string;
  name: string;
  /** <title> tag — keep under ~60 chars */
  metaTitle: string;
  /** meta description — keep 140–160 chars */
  metaDescription: string;
  headline: string;
  lede: string;
  /** Direct 40–60 word answer shown at the top of the page (AEO "answer box") */
  answer: string;
  icon: IconName;
  problems: string[];
  capabilities: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  outcomes: string[];
  faqs: Faq[];
};

export type IconName =
  | 'report'
  | 'plug'
  | 'shield'
  | 'calendar'
  | 'spark'
  | 'link'
  | 'check'
  | 'lock'
  | 'chart'
  | 'layers'
  | 'search'
  | 'users'
  | 'file'
  | 'key'
  | 'eye'
  | 'server';

export const SOLUTIONS: Solution[] = [
  {
    slug: 'financial-reporting',
    name: 'Financial Reporting',
    metaTitle: 'AI Financial Reporting Software for Finance Teams | Fidorn',
    metaDescription:
      'Automate management reports, board packs and variance commentary with Fidorn. AI drafts the narrative, you review and publish — every number linked to source.',
    headline: 'Board-ready financial reports in hours, not weeks',
    lede: 'Fidorn assembles your P&L, balance sheet, cash flow and KPI packs automatically, then drafts variance commentary your team can review and approve.',
    answer:
      'AI financial reporting uses software to pull data from your ERP and other systems, build standard statements and KPI packs, and draft variance commentary automatically. With Fidorn, finance teams review and approve instead of copying numbers between spreadsheets, and every figure stays linked to its source transaction.',
    icon: 'report',
    problems: [
      'Analysts spend days copying numbers from the ERP into spreadsheets and slides',
      'Variance commentary is rewritten from scratch every month',
      'Late adjustments force a full rebuild of the reporting pack',
      'Leadership gets different numbers from different reports',
    ],
    capabilities: [
      {
        title: 'Report templates that refresh themselves',
        body: 'Build your management pack once. Fidorn refreshes every table, chart and KPI when the ledger changes.',
      },
      {
        title: 'AI-drafted variance commentary',
        body: 'Fidorn explains movements against budget and prior period in plain language, citing the drivers behind each number.',
      },
      {
        title: 'Drill-down to transaction level',
        body: 'Click any figure in a report to see the journal entries and source documents behind it.',
      },
      {
        title: 'Export to the formats you already use',
        body: 'Publish to PDF, Excel, PowerPoint or a secure share link for the board.',
      },
    ],
    steps: [
      { title: 'Connect', body: 'Link your ERP, consolidation tool and spreadsheets in minutes.' },
      { title: 'Configure', body: 'Map your chart of accounts and pick report templates.' },
      { title: 'Generate', body: 'Fidorn builds the pack and drafts commentary.' },
      { title: 'Review & publish', body: 'Approve, comment and share with a full audit trail.' },
    ],
    outcomes: [
      'Faster reporting cycles',
      'One consistent set of numbers',
      'More time for analysis, less for formatting',
    ],
    faqs: [
      {
        q: 'What reports can Fidorn generate automatically?',
        a: 'Fidorn generates income statements, balance sheets, cash-flow statements, budget-vs-actual reports, KPI dashboards, management packs and board packs. You can also build custom templates for department or entity-level reporting.',
      },
      {
        q: 'Does the AI change my numbers?',
        a: 'No. Numbers always come directly from your connected systems. The AI only drafts narrative commentary and highlights anomalies — a person on your team reviews and approves everything before it is published.',
      },
      {
        q: 'Can I keep my existing Excel templates?',
        a: 'Yes. You can import existing Excel layouts and Fidorn will populate them from live data, so your stakeholders keep the format they know.',
      },
    ],
  },
  {
    slug: 'data-integration',
    name: 'Data Integration',
    metaTitle: 'Connect ERP, Bank & Spreadsheet Data for Finance | Fidorn',
    metaDescription:
      'Fidorn connects ERPs, banks, billing, payroll and spreadsheets into one governed finance data layer — no data engineering team required.',
    headline: 'One source of truth for every finance number',
    lede: 'Fidorn connects the systems your finance team relies on and keeps the data reconciled, mapped and ready for reporting.',
    answer:
      'Finance data integration means bringing ledger, bank, billing, payroll and spreadsheet data into one consistent model. Fidorn does this with pre-built connectors and AI-assisted account mapping, so finance teams get a single, reconciled source of truth without building pipelines or hiring data engineers.',
    icon: 'plug',
    problems: [
      'Data lives in the ERP, bank portals, billing tools and dozens of spreadsheets',
      'Every entity uses a slightly different chart of accounts',
      'Manual exports break when someone renames a column',
      'Nobody is sure which file is the latest version',
    ],
    capabilities: [
      {
        title: 'Pre-built finance connectors',
        body: 'Connect common ERPs, banks, billing, payroll and CRM systems without code.',
      },
      {
        title: 'AI-assisted account mapping',
        body: 'Fidorn suggests mappings between charts of accounts across entities; your team confirms them.',
      },
      {
        title: 'Spreadsheet ingestion',
        body: 'Upload or sync Excel and Google Sheets files and keep them versioned alongside system data.',
      },
      {
        title: 'Data quality checks',
        body: 'Automatic checks flag missing periods, unbalanced journals and unexpected values before they reach a report.',
      },
    ],
    steps: [
      { title: 'Connect sources', body: 'Authorise read-only access to each system.' },
      { title: 'Map', body: 'Review AI-suggested account and entity mappings.' },
      { title: 'Validate', body: 'Fidorn reconciles totals back to each source.' },
      { title: 'Use everywhere', body: 'Reports, close and audit work all read from the same model.' },
    ],
    outcomes: ['No more version confusion', 'Multi-entity data in one place', 'Read-only, governed access'],
    faqs: [
      {
        q: 'Which systems can Fidorn connect to?',
        a: 'Fidorn connects to common ERP and accounting systems, banks, billing, payroll and CRM tools, as well as Excel and Google Sheets. See the integrations page for the current list, or ask us about a specific system.',
      },
      {
        q: 'Does Fidorn write data back into my ERP?',
        a: 'By default Fidorn uses read-only access. Your ERP remains the system of record.',
      },
      {
        q: 'Do we need a data engineering team?',
        a: 'No. Connectors and mappings are set up by finance users, with help from the Fidorn team during onboarding.',
      },
    ],
  },
  {
    slug: 'audit-readiness',
    name: 'Audit Readiness',
    metaTitle: 'Audit-Ready Financial Data & Evidence Trails | Fidorn',
    metaDescription:
      'Stay audit-ready all year. Fidorn links every reported number to source transactions, documents and approvals, so auditor requests take minutes, not weeks.',
    headline: 'Be audit-ready every day, not just at year-end',
    lede: 'Fidorn keeps a complete, timestamped trail from every reported figure back to the transactions, documents and approvals behind it.',
    answer:
      'Being audit-ready means every number in your financial statements can be traced to source data, supporting documents and approvals at any time. Fidorn automates this by linking each reported figure to its transactions and evidence, logging every change and approval, and packaging it for auditors on request.',
    icon: 'shield',
    problems: [
      'Audit requests trigger weeks of searching through emails and shared drives',
      'Adjustments are made without a clear record of who approved them',
      'Supporting documents are scattered across systems',
      'The same questions come back every audit cycle',
    ],
    capabilities: [
      {
        title: 'Number-to-source lineage',
        body: 'Every figure in every report links back to its journal entries, source system and supporting documents.',
      },
      {
        title: 'Immutable activity log',
        body: 'Every edit, mapping change, comment and approval is timestamped and attributed to a user.',
      },
      {
        title: 'Auditor workspace',
        body: 'Give auditors scoped, read-only access to the evidence they need — no more email chains.',
      },
      {
        title: 'Evidence request tracking',
        body: 'Track PBC (provided-by-client) requests, owners and due dates in one place.',
      },
    ],
    steps: [
      { title: 'Capture', body: 'Evidence and approvals are captured as work happens.' },
      { title: 'Link', body: 'Fidorn links documents to the numbers they support.' },
      { title: 'Review', body: 'Controllers review exceptions before auditors see them.' },
      { title: 'Share', body: 'Auditors self-serve from a secure workspace.' },
    ],
    outcomes: ['Shorter audit fieldwork', 'Fewer auditor follow-ups', 'Clear approval history'],
    faqs: [
      {
        q: 'What does "audit-ready" mean for a finance team?',
        a: 'It means every reported number can be traced to source transactions, supporting evidence and documented approvals at any time — not only after weeks of preparation before an audit.',
      },
      {
        q: 'Can external auditors log in to Fidorn?',
        a: 'Yes. You can invite auditors with scoped, read-only access to specific periods, entities and evidence folders. Their activity is logged.',
      },
      {
        q: 'Does Fidorn replace our auditors?',
        a: 'No. Fidorn helps your team prepare complete, well-organised evidence so the audit itself runs faster and with fewer follow-up requests.',
      },
    ],
  },
  {
    slug: 'month-end-close',
    name: 'Month-End Close',
    metaTitle: 'Faster Month-End Close with AI Reconciliation | Fidorn',
    metaDescription:
      'Shorten your month-end close with Fidorn. AI-assisted reconciliations, close checklists and anomaly detection keep the whole team on schedule.',
    headline: 'Close the books faster, with fewer surprises',
    lede: 'Fidorn automates reconciliations, flags anomalies early and keeps your close checklist moving — so reporting can start sooner.',
    answer:
      'A faster month-end close comes from automating reconciliations, catching errors early and giving everyone a shared checklist. Fidorn matches transactions across ledgers and bank data, flags unusual entries with AI, and tracks every close task and sign-off so the team finishes on time with a full audit trail.',
    icon: 'calendar',
    problems: [
      'Reconciliations are done line by line in spreadsheets',
      'Errors are discovered after reports have gone out',
      'Close status lives in someone’s head or an outdated checklist',
      'Reviewers lack context on what changed and why',
    ],
    capabilities: [
      {
        title: 'Automated reconciliations',
        body: 'Match bank, sub-ledger and intercompany balances automatically; only exceptions need attention.',
      },
      {
        title: 'Anomaly detection',
        body: 'AI flags unusual journals, duplicate entries and out-of-pattern balances as soon as they post.',
      },
      {
        title: 'Close checklist & sign-offs',
        body: 'Assign tasks, set dependencies and capture preparer/reviewer sign-off for each step.',
      },
      {
        title: 'Real-time close dashboard',
        body: 'See exactly where the close stands across entities and owners.',
      },
    ],
    steps: [
      { title: 'Plan', body: 'Roll forward your close checklist each period.' },
      { title: 'Reconcile', body: 'Fidorn auto-matches and surfaces exceptions.' },
      { title: 'Review', body: 'Reviewers approve with full context.' },
      { title: 'Report', body: 'Closed data flows straight into reporting.' },
    ],
    outcomes: ['Fewer manual reconciliations', 'Earlier error detection', 'Visible close status'],
    faqs: [
      {
        q: 'How does AI speed up the month-end close?',
        a: 'AI matches transactions automatically, flags anomalies as they post rather than at review time, and drafts explanations for unusual movements. Your team spends time on exceptions instead of routine matching.',
      },
      {
        q: 'Does Fidorn work for multi-entity groups?',
        a: 'Yes. Fidorn supports multiple entities and currencies, including intercompany reconciliation and consolidated close tracking.',
      },
    ],
  },
];

export const getSolution = (slug: string) => SOLUTIONS.find((s) => s.slug === slug);
