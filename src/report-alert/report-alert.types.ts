import type { InferType } from 'yup';

import type { Report } from '../report/report.types';
import { ReportResponseEntity } from '../report/report.types';
import type schema from './report-alert.schema';

export type ReportAlert = {
  id: number;
  bureau: string;
  alertType: string;
  action: string;
  message: string;
  meta: any;
  reportId?: string;
  report?: Report;
  createdAt: Date;
};

export type ValidatedReportAlert = InferType<typeof schema>;

export class ReportAlertResponseEntity {
  id?: number;

  alertType: string;

  action: string;

  message: string;

  meta: any;

  bureau: string;

  reportId?: string;

  report?: ReportResponseEntity;

  createdAt: Date;

  constructor(reportAlert: ReportAlert, caller: string) {
    if (caller === 'reportAlert') {
      this.id = reportAlert.id;
    }
    this.alertType = reportAlert.alertType;
    this.action = reportAlert.action;
    this.message = reportAlert.message;
    this.meta = reportAlert.meta;
    this.bureau = reportAlert.bureau;
    if (reportAlert.reportId) {
      this.reportId = reportAlert.reportId;
    }
    if (reportAlert.report) {
      this.report = new ReportResponseEntity(reportAlert.report, caller);
    }
    this.createdAt = reportAlert.createdAt;
  }
}

export type ListReportAlertsResult = {
  data: ReportAlertResponseEntity[];
};
