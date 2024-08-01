import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { ReportRepository } from '../report/report.repository';
import { CreditScoreController } from './creditScore.controller';
import { CreditScoreRepository } from './creditScore.repository';
import { CreditScoreService } from './creditScore.service';

const controller: CreditScoreController = new CreditScoreController(
  new CreditScoreService(new CreditScoreRepository(), new ReportRepository()),
);

export const getByReport = middy(controller.getByReport)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());

export const listCreditScores = middy(controller.listCreditScores)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
