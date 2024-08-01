import * as middy from 'middy';

import { sequelizeMiddleware } from '../../middlewares';
import { S3Service } from '../../shared/s3.service';
import { AccountRepository } from '../account/account.repository';
import { CreditScoreRepository } from '../credit-score/creditScore.repository';
import { CreditorRepository } from '../creditor/creditor.repository';
import { CustomerStatementRepository } from '../customer-statement/customerStatement.repository';
import { DisputeLetterRepository } from '../dispute-letter/dispute-letter.repository';
import { DisputeLetterService } from '../dispute-letter/dispute-letter.service';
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
import { CognitoController } from './cognito.controller';
import { S3Controller } from './s3.controller';
import { SqsController } from './sqs.controller';

const subscriptionService = new SubscriptionService(
  new UserService(new UserRepository()),
  new SubscriptionRepository(),
);

const cognitoController = new CognitoController();
const sqsController = new SqsController(
  new UserService(new UserRepository()),
  subscriptionService,
);
const s3Controller = new S3Controller(
  new S3Service(),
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
  new DisputeLetterService(new DisputeLetterRepository()),
);

export const preSignUpTrigger = middy(cognitoController.preSignUpTrigger);
export const stripeQueueProcessor = middy(sqsController.processStripeQueue).use(
  sequelizeMiddleware(),
);
export const disputeLetterProcessor = middy(
  sqsController.processDisputeLetterQueue,
).use(sequelizeMiddleware());
export const s3JsonFilesProcessor = middy(s3Controller.processJsonFiles).use(
  sequelizeMiddleware(),
);
