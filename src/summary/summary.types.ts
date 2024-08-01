import type { InferType } from 'yup';

import type { Report } from '../report/report.types';
import { ReportResponseEntity } from '../report/report.types';
import type schema from './summary.schema';

export type Summary = {
  id: number;
  totalAccounts: number | null;
  openAccounts: number | null;
  closedAccounts: number | null;
  delinquentAccounts: number | null;
  derogatoryAccounts: number | null;
  collection: number | null;
  balance: number | null;
  payments: number | null;
  publicRecords: number | null;
  inquiries: number | null;
  bureau: string;
  report?: Report;
};

export type ValidatedSummary = InferType<typeof schema>;

export class SummaryResponseEntity {
  id?: number;

  totalAccounts: number | null;

  openAccounts: number | null;

  closedAccounts: number | null;

  delinquentAccounts: number | null;

  derogatoryAccounts: number | null;

  collection: number | null;

  balance: number | null;

  payments: number | null;

  publicRecords: number | null;

  inquiries: number | null;

  bureau: string;

  report?: ReportResponseEntity;

  constructor(summary: Summary, caller: string) {
    if (caller === 'summary') {
      this.id = summary.id;
    }
    this.totalAccounts = summary.totalAccounts;
    this.openAccounts = summary.openAccounts;
    this.closedAccounts = summary.closedAccounts;
    this.delinquentAccounts = summary.delinquentAccounts;
    this.derogatoryAccounts = summary.derogatoryAccounts;
    this.collection = summary.collection;
    this.balance = summary.balance;
    this.payments = summary.payments;
    this.publicRecords = summary.publicRecords;
    this.inquiries = summary.inquiries;
    this.bureau = summary.bureau;
    if (summary.report) {
      this.report = new ReportResponseEntity(summary.report, caller);
    }
  }
}

export type CreateSummaryResult = {
  data: SummaryResponseEntity;
};

export type GetSummariesResult = {
  data: SummaryResponseEntity[];
};
