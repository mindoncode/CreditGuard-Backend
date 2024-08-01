import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { S3Service } from '../../shared/s3.service';
import { AccountRepository } from '../account/account.repository';
import { CreditScoreRepository } from '../credit-score/creditScore.repository';
import { CreditorRepository } from '../creditor/creditor.repository';
import { CustomerStatementRepository } from '../customer-statement/customerStatement.repository';
import { DisputeRoundRepository } from '../dispute-round/dispute-round.repository';
import { DisputeRoundService } from '../dispute-round/dispute-round.service';
import { InquiryRepository } from '../inquiry/inquiry.repository';
import { PersonalInformationRepository } from '../personal-information/personalInformation.repository';
import { ReportRepository } from '../report/report.repository';
import { ReportService } from '../report/report.service';
import { ReportAlertRepository } from '../report-alert/report-alert.repository';
import { SubscriptionRepository } from '../subscriptions/subscription.repository';
import { SubscriptionService } from '../subscriptions/subscription.service';
import { SummaryRepository } from '../summary/summary.repository';
import { UserRepository } from '../user/user.repository';
import { UserService } from '../user/user.service';
import { DisputeLetterController } from './dispute-letter.controller';
import { DisputeLetterRepository } from './dispute-letter.repository';
import { DisputeLetterService } from './dispute-letter.service';

const controller = new DisputeLetterController(
  new DisputeLetterService(new DisputeLetterRepository()),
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
  new SubscriptionService(
    new UserService(new UserRepository()),
    new SubscriptionRepository(),
  ),
  new UserService(new UserRepository()),
  new DisputeRoundService(new DisputeRoundRepository()),
  new S3Service(),
);

export const generate = middy(controller.generate)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());

export const listLettersByDisputeRoundId = middy(
  controller.listLettersByDisputeRoundId,
)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
