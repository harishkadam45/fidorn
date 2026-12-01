/**
 * TODO(client): replace with Fidorn's confirmed connector list before launch.
 * Names here are illustrative categories of systems finance teams commonly use.
 */
export type Integration = { name: string; category: IntegrationCategory };
export type IntegrationCategory =
  | 'ERP & Accounting'
  | 'Banking & Payments'
  | 'Billing & Revenue'
  | 'Payroll & HR'
  | 'CRM'
  | 'Spreadsheets & Data';

export const INTEGRATIONS: Integration[] = [
  { name: 'NetSuite', category: 'ERP & Accounting' },
  { name: 'SAP', category: 'ERP & Accounting' },
  { name: 'Microsoft Dynamics 365', category: 'ERP & Accounting' },
  { name: 'Sage Intacct', category: 'ERP & Accounting' },
  { name: 'QuickBooks Online', category: 'ERP & Accounting' },
  { name: 'Xero', category: 'ERP & Accounting' },
  { name: 'Bank feeds (Open Banking)', category: 'Banking & Payments' },
  { name: 'Stripe', category: 'Banking & Payments' },
  { name: 'Chargebee', category: 'Billing & Revenue' },
  { name: 'Zuora', category: 'Billing & Revenue' },
  { name: 'Gusto', category: 'Payroll & HR' },
  { name: 'ADP', category: 'Payroll & HR' },
  { name: 'Salesforce', category: 'CRM' },
  { name: 'HubSpot', category: 'CRM' },
  { name: 'Microsoft Excel', category: 'Spreadsheets & Data' },
  { name: 'Google Sheets', category: 'Spreadsheets & Data' },
  { name: 'Snowflake', category: 'Spreadsheets & Data' },
  { name: 'BigQuery', category: 'Spreadsheets & Data' },
];

export const INTEGRATION_CATEGORIES = [...new Set(INTEGRATIONS.map((i) => i.category))];
