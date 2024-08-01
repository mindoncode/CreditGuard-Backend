import type { InferType } from 'yup';

import type { Report } from '../report/report.types';
import { ReportResponseEntity } from '../report/report.types';
import type schema from './customerStatement.schema';

export type CustomerStatement = {
  id: number;
  statement: string | null;
  bureau: string;
  report?: Report;
};

export type ValidatedCustomerStatement = InferType<typeof schema>;

export class CustomerStatementResponseEntity {
  id?: number;

  statement: string | null;

  bureau: string;

  report?: ReportResponseEntity;

  constructor(customerStatement: CustomerStatement, _caller: string) {
    if (_caller === 'customerStatement') {
      this.id = customerStatement.id;
    }
    this.statement = customerStatement.statement;
    this.bureau = customerStatement.bureau;
    if (customerStatement.report) {
      this.report = new ReportResponseEntity(customerStatement.report, _caller);
    }
  }
}

export type CreateCustomerStatementResult = {
  data: CustomerStatementResponseEntity;
};

export type GetCustomerStatementsResult = {
  data: CustomerStatementResponseEntity[];
};
