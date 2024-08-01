import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import type { ReportRepository } from '../report/report.repository';
import type { SummaryRepository } from './summary.repository';
import type { Summary } from './summary.types';

export class SummaryService {
  public constructor(
    private readonly repository: SummaryRepository,
    private readonly reportRepository: ReportRepository,
  ) {}

  public async getByReport(
    reportId: number,
    userId: string,
  ): Promise<Summary[]> {
    if (!(await this.reportRepository.get({ id: reportId, userId }))) {
      throw new BadRequestResult(ErrorCode.NotFound, 'invalid report id');
    }
    return this.repository.get({ reportId });
  }
}
