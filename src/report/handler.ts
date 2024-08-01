import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { S3Service } from '../../shared/s3.service';
import { AccountRepository } from '../account/account.repository';
import { CreditScoreRepository } from '../credit-score/creditScore.repository';
import { CreditorRepository } from '../creditor/creditor.repository';
import { CustomerStatementRepository } from '../customer-statement/customerStatement.repository';
import { InquiryRepository } from '../inquiry/inquiry.repository';
import { PersonalInformationRepository } from '../personal-information/personalInformation.repository';
import { ReportAlertRepository } from '../report-alert/report-alert.repository';
import { SummaryRepository } from '../summary/summary.repository';
import { ReportController } from './report.controller';
import { ReportRepository } from './report.repository';
import { ReportService } from './report.service';

const controller: ReportController = new ReportController(
  new ReportService(
    new ReportRepository(),
    new PersonalInformationRepository(),
    new CustomerStatementRepository(),
    new CreditScoreRepository(),
    new SummaryRepository(),
    new AccountRepository(),
    new CreditorRepository(),
    new InquiryRepository(),
    new ReportAlertRepository(),
  ),
  new S3Service(),
);

export const getLatestReport = middy(controller.getLatestReport)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
export const listMyReports = middy(controller.listMyReports)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
export const processReport = middy(controller.processReport)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
export const processReportAlerts = middy(controller.processReportAlerts)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
