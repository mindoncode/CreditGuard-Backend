import type { InferType } from 'yup';

import type { PaginationKeys } from '../../shared/api.interfaces';
import type { Account } from '../account/account.types';
import { AccountResponseEntity } from '../account/account.types';
import type { CreditScore } from '../credit-score/creditScore.types';
import { CreditScoreResponseEntity } from '../credit-score/creditScore.types';
import type { Creditor } from '../creditor/creditor.types';
import { CreditorResponseEntity } from '../creditor/creditor.types';
import type { CustomerStatement } from '../customer-statement/customerStatement.types';
import { CustomerStatementResponseEntity } from '../customer-statement/customerStatement.types';
import type { Inquiry } from '../inquiry/inquiry.types';
import { InquiryResponseEntity } from '../inquiry/inquiry.types';
import type { PersonalInformation } from '../personal-information/personalInformation.types';
import { PersonalInformationResponseEntity } from '../personal-information/personalInformation.types';
import type { Summary } from '../summary/summary.types';
import { SummaryResponseEntity } from '../summary/summary.types';
import type { User } from '../user/user.types';
import { UserResponseEntity } from '../user/user.types';
import type schema from './report.schema';

export type Report = {
  id: number;
  name: string | null;
  reference: string | null;
  date: string | null;
  s3Key: string;
  provider: string;
  customerStatements?: CustomerStatement[];
  personalInformation?: PersonalInformation[];
  creditScores?: CreditScore[];
  summaries?: Summary[];
  accounts?: Account[];
  inquiries?: Inquiry[];
  creditors?: Creditor[];
  user?: User;
};

export type ValidatedReport = InferType<typeof schema>;

export class ReportResponseEntity {
  id?: number;

  name: string | null;

  reference: string | null;

  date: string | null;

  s3Key?: string;

  provider?: string;

  customerStatements?: CustomerStatementResponseEntity[];

  personalInformation?: PersonalInformationResponseEntity[];

  creditScores?: CreditScoreResponseEntity[];

  summaries?: SummaryResponseEntity[];

  accounts?: AccountResponseEntity[];

  inquiries?: InquiryResponseEntity[];

  creditors?: CreditorResponseEntity[];

  user?: UserResponseEntity;

  constructor(report: Report, caller: string) {
    if (caller === 'me' || caller === 'reportAlert') {
      this.id = report.id;
    }
    this.name = report.name;
    this.reference = report.reference;
    this.date = report.date;
    this.s3Key = report.s3Key;
    this.provider = report.provider;
    if (report.user) {
      this.user = new UserResponseEntity(report.user, caller);
    }
    if (report.customerStatements) {
      this.customerStatements = report.customerStatements?.map(
        (customerStatement: CustomerStatement) =>
          new CustomerStatementResponseEntity(customerStatement, caller),
      );
    }
    if (report.personalInformation) {
      this.personalInformation = report.personalInformation?.map(
        (personalInformation: PersonalInformation) =>
          new PersonalInformationResponseEntity(personalInformation, caller),
      );
    }
    if (report.creditScores) {
      this.creditScores = report.creditScores?.map(
        (creditScore: CreditScore) =>
          new CreditScoreResponseEntity(creditScore, caller),
      );
    }
    if (report.summaries) {
      this.summaries = report.summaries?.map(
        (summary: Summary) => new SummaryResponseEntity(summary, caller),
      );
    }
    if (report.accounts) {
      this.accounts = report.accounts?.map(
        (account: Account) => new AccountResponseEntity(account, caller),
      );
    }
    if (report.inquiries) {
      this.inquiries = report.inquiries?.map(
        (inquiry: Inquiry) => new InquiryResponseEntity(inquiry, caller),
      );
    }
    if (report.creditors) {
      this.creditors = report.creditors?.map(
        (creditor: Creditor) => new CreditorResponseEntity(creditor, caller),
      );
    }
  }
}

export type CreateReportResult = {
  data: ReportResponseEntity;
};

export type GetReportResult = {
  data: ReportResponseEntity;
};

export interface ListReportsResult {
  data: Omit<PaginationKeys, 'search'> & {
    reports: Array<ReportResponseEntity>;
  };
}
