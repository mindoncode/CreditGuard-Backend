import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import type { ReportRepository } from '../report/report.repository';
import type { AccountRepository } from './account.repository';
import type { Account } from './account.types';

export class AccountService {
  public constructor(
    private readonly accountRepository: AccountRepository,
    private readonly reportRepository: ReportRepository,
  ) {}

  public async getByReport(
    reportId: number,
    userId: string,
  ): Promise<Account[]> {
    if (!(await this.reportRepository.get({ id: reportId, userId }))) {
      throw new BadRequestResult(ErrorCode.NotFound, 'invalid report id');
    }
    return this.accountRepository.get({ reportId });
  }
}
