import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import type { ReportRepository } from '../report/report.repository';
import type { ReportAlertRepository } from './report-alert.repository';
import type { ReportAlert } from './report-alert.types';

export class ReportAlertService {
  public constructor(
    private readonly repository: ReportAlertRepository,
    private readonly reportRepository: ReportRepository,
  ) {}

  public async getByReport(
    reportId: number,
    userId: string,
  ): Promise<ReportAlert[]> {
    if (!(await this.reportRepository.get({ id: reportId, userId }))) {
      throw new BadRequestResult(ErrorCode.NotFound, 'invalid report id');
    }
    return this.repository.get({ reportId });
  }

  public async list(userId: string): Promise<ReportAlert[]> {
    return this.repository.list({ userId });
  }
}
