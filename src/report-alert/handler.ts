import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { ReportRepository } from '../report/report.repository';
import { ReportAlertController } from './report-alert.controller';
import { ReportAlertRepository } from './report-alert.repository';
import { ReportAlertService } from './report-alert.service';

const controller: ReportAlertController = new ReportAlertController(
  new ReportAlertService(new ReportAlertRepository(), new ReportRepository()),
);

export const getByReport = middy(controller.getByReport)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
export const list = middy(controller.list)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
