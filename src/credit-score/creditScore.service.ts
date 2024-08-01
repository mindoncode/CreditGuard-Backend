import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import type { ReportRepository } from '../report/report.repository';
import type { CreditScoreRepository } from './creditScore.repository';
import type { CreditScore } from './creditScore.types';

export class CreditScoreService {
  public constructor(
    private readonly creditScoreRepository: CreditScoreRepository,
    private readonly reportRepository: ReportRepository,
  ) {}

  public async getByReport(
    reportId: number,
    userId: string,
  ): Promise<CreditScore[]> {
    if (!(await this.reportRepository.get({ id: reportId, userId }))) {
      throw new BadRequestResult(ErrorCode.NotFound, 'invalid report id');
    }
    return this.creditScoreRepository.list({ reportId });
  }

  public async listScores(userId: string): Promise<CreditScore[]> {
    return this.creditScoreRepository.list({ userId });
  }
}
