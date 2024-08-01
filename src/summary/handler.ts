import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { ReportRepository } from '../report/report.repository';
import { SummaryController } from './summary.controller';
import { SummaryRepository } from './summary.repository';
import { SummaryService } from './summary.service';

const controller: SummaryController = new SummaryController(
  new SummaryService(new SummaryRepository(), new ReportRepository()),
);

export const getByReport = middy(controller.getByReport)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
