import { number, object, string } from 'yup';

const schema = object({
  totalAccounts: number().nullable(),
  openAccounts: number().nullable(),
  closedAccounts: number().nullable(),
  delinquentAccounts: number().nullable(),
  derogatoryAccounts: number().nullable(),
  collection: number().nullable(),
  balance: number().nullable(),
  payments: number().nullable(),
  publicRecords: number().nullable(),
  inquiries: number().nullable(),
  bureau: string().trim().required(),
  reportId: string().trim().required(),
});

export default schema;
