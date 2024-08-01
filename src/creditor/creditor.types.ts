import type { InferType } from 'yup';

import type { Report } from '../report/report.types';
import { ReportResponseEntity } from '../report/report.types';
import type schema from './creditor.schema';

export type Creditor = {
  id: number;
  name: string | null;
  address: string | null;
  phone: string | null;
  report?: Report;
};

export type ValidatedCreditor = InferType<typeof schema>;

export class CreditorResponseEntity {
  id?: number;

  name: string | null;

  address: string | null;

  phone: string | null;

  report?: ReportResponseEntity;

  constructor(creditor: Creditor, caller: string) {
    if (caller === 'creditor') {
      this.id = creditor.id;
    }
    this.name = creditor.name;
    this.address = creditor.address;
    this.phone = creditor.phone;
    if (creditor.report) {
      this.report = new ReportResponseEntity(creditor.report, caller);
    }
  }
}

export type CreateCreditorResult = {
  data: CreditorResponseEntity;
};

export type GetCreditorsResult = {
  data: CreditorResponseEntity[];
};
