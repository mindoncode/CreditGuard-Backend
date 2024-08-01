import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import type { ReportRepository } from '../report/report.repository';
import type { CreditorRepository } from './creditor.repository';
import type { Creditor } from './creditor.types';

export class CreditorService {
  public constructor(
    private readonly creditorRepository: CreditorRepository,
    private readonly reportRepository: ReportRepository,
  ) {}

  public async getByReport(
    reportId: number,
    userId: string,
  ): Promise<Creditor[]> {
    if (!(await this.reportRepository.get({ id: reportId, userId }))) {
      throw new BadRequestResult(ErrorCode.NotFound, 'invalid report id');
    }
    return this.creditorRepository.get({ reportId });
  }
}
