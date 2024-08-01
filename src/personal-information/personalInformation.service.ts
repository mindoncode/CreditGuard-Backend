import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import type { ReportRepository } from '../report/report.repository';
import type { PersonalInformationRepository } from './personalInformation.repository';
import type { PersonalInformation } from './personalInformation.types';

export class PersonalInformationService {
  public constructor(
    private readonly repository: PersonalInformationRepository,
    private readonly reportRepository: ReportRepository,
  ) {}

  public async getByReport(
    reportId: number,
    userId: string,
  ): Promise<PersonalInformation[]> {
    if (!(await this.reportRepository.get({ id: reportId, userId }))) {
      throw new BadRequestResult(ErrorCode.NotFound, 'invalid report id');
    }
    return this.repository.get({ reportId });
  }
}
