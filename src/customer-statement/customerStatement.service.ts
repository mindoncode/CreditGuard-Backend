import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import type { ReportRepository } from '../report/report.repository';
import type { CustomerStatementRepository } from './customerStatement.repository';
import type { CustomerStatement } from './customerStatement.types';

export class CustomerStatementService {
  public constructor(
    private readonly repository: CustomerStatementRepository,
    private readonly reportRepository: ReportRepository,
  ) {}

  public async getByReport(
    reportId: number,
    userId: string,
  ): Promise<CustomerStatement[]> {
    if (!(await this.reportRepository.get({ id: reportId, userId }))) {
      throw new BadRequestResult(ErrorCode.NotFound, 'invalid report id');
    }
    return this.repository.get({ reportId });
  }
}
