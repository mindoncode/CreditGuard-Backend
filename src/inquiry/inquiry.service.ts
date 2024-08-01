import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import type { ReportRepository } from '../report/report.repository';
import type { InquiryRepository } from './inquiry.repository';
import type { Inquiry } from './inquiry.types';

export class InquiryService {
  public constructor(
    private readonly repository: InquiryRepository,
    private readonly reportRepository: ReportRepository,
  ) {}

  public async getByReport(
    reportId: number,
    userId: string,
  ): Promise<Inquiry[]> {
    if (!(await this.reportRepository.get({ id: reportId, userId }))) {
      throw new BadRequestResult(ErrorCode.NotFound, 'invalid report id');
    }
    return this.repository.get({ reportId });
  }
}
