import type { IconName } from './solutions';

export const PLATFORM_FEATURES: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'plug',
    title: 'Connect every finance system',
    body: 'Pre-built connectors for ERPs, banks, billing, payroll and spreadsheets — read-only by default.',
  },
  {
    icon: 'layers',
    title: 'Unified finance data model',
    body: 'Multi-entity, multi-currency data mapped to one chart of accounts with AI-assisted mapping.',
  },
  {
    icon: 'report',
    title: 'Automated reporting packs',
    body: 'Management accounts, board packs and KPI dashboards that refresh when the ledger changes.',
  },
  {
    icon: 'spark',
    title: 'AI commentary & insights',
    body: 'Plain-language variance explanations and anomaly alerts, always reviewed by your team.',
  },
  {
    icon: 'calendar',
    title: 'Close management',
    body: 'Reconciliations, checklists and sign-offs that keep the month-end on schedule.',
  },
  {
    icon: 'shield',
    title: 'Audit-ready by design',
    body: 'Number-to-source lineage, immutable logs and a read-only workspace for auditors.',
  },
];

export const HOME_STEPS = [
  { title: 'Connect your systems', body: 'Link your ERP, banks and spreadsheets with read-only access in minutes.' },
  { title: 'Map and validate', body: 'Fidorn suggests account mappings and reconciles totals back to every source.' },
  { title: 'Automate the work', body: 'Reports, reconciliations and commentary are generated for your review.' },
  { title: 'Approve and share', body: 'Sign off, publish to the board and give auditors self-serve evidence.' },
];
