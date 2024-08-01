import type { InferType } from 'yup';

import type { Report } from '../report/report.types';
import { ReportResponseEntity } from '../report/report.types';
import type schema from './account.schema';

export type Account = {
  id: number;
  creditor: string | null;
  creditorId: string | null;
  number: string | null;
  type: string | null;
  typeDetail: string | null;
  bureauCode: string | null;
  status: string | null;
  monthlyPayment: number | null;
  balance: number | null;
  termMonths: number | null;
  highCredit: number | null;
  creditLimit: number | null;
  pastDue: number | null;
  paymentStatus: string | null;
  dateOpened: string | null;
  lastReported: string | null;
  lastActive: string | null;
  lastPayment: string | null;
  comments: string | null;
  paymentHistory: { [key: string]: any }[] | null;
  remarks: string | null;
  bureau: string;
  report?: Report;
};

export type ValidatedAccount = InferType<typeof schema>;

export class AccountResponseEntity {
  id?: number;

  creditor: string | null;

  creditorId: string | null;

  number: string | null;

  type: string | null;

  typeDetail: string | null;

  bureauCode: string | null;

  status: string | null;

  monthlyPayment: number | null;

  balance: number | null;

  termMonths: number | null;

  highCredit: number | null;

  creditLimit: number | null;

  pastDue: number | null;

  paymentStatus: string | null;

  dateOpened: string | null;

  lastReported: string | null;

  lastActive: string | null;

  lastPayment: string | null;

  comments: string | null;

  paymentHistory: { [key: string]: any }[] | null;

  remarks: string | null;

  bureau: string;

  report?: ReportResponseEntity;

  constructor(account: Account, caller: string) {
    if (caller === 'account') {
      this.id = account.id;
    }
    this.creditor = account.creditor;
    this.creditorId = account.creditorId;
    this.number = account.number;
    this.type = account.type;
    this.typeDetail = account.typeDetail;
    this.bureauCode = account.bureauCode;
    this.status = account.status;
    this.monthlyPayment = account.monthlyPayment;
    this.balance = account.balance;
    this.termMonths = account.termMonths;
    this.highCredit = account.highCredit;
    this.creditLimit = account.creditLimit;
    this.pastDue = account.pastDue;
    this.paymentStatus = account.paymentStatus;
    this.dateOpened = account.dateOpened;
    this.lastReported = account.lastReported;
    this.lastActive = account.lastActive;
    this.lastPayment = account.lastPayment;
    this.comments = account.comments;
    this.paymentHistory = account.paymentHistory;
    this.remarks = account.remarks;
    this.bureau = account.bureau;
    if (account.report) {
      this.report = new ReportResponseEntity(account.report, caller);
    }
  }
}

export type CreateAccountResult = {
  data: AccountResponseEntity;
};

export type GetAccountResult = {
  data: AccountResponseEntity[];
};
