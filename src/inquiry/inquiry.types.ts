import type { InferType } from 'yup';

import type { Report } from '../report/report.types';
import { ReportResponseEntity } from '../report/report.types';
import type schema from './inquiry.schema';

export type Inquiry = {
  id: number;
  creditor: string | null;
  type: string | null;
  date: string | null;
  bureau: string;
  report?: Report;
};

export type ValidatedInquiry = InferType<typeof schema>;

export class InquiryResponseEntity {
  id?: number;

  creditor: string | null;

  type: string | null;

  date: string | null;

  bureau: string;

  report?: ReportResponseEntity;

  constructor(inquiry: Inquiry, caller: string) {
    if (caller === 'inquiry') {
      this.id = inquiry.id;
    }
    this.creditor = inquiry.creditor;
    this.type = inquiry.type;
    this.date = inquiry.date;
    this.bureau = inquiry.bureau;
    if (inquiry.report) {
      this.report = new ReportResponseEntity(inquiry.report, caller);
    }
  }
}

export type CreateInquiryResult = {
  data: InquiryResponseEntity;
};

export type GetInquiriesResult = {
  data: InquiryResponseEntity[];
};
