import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { ReportRepository } from '../report/report.repository';
import { CreditorController } from './creditor.controller';
import { CreditorRepository } from './creditor.repository';
import { CreditorService } from './creditor.service';

const controller: CreditorController = new CreditorController(
  new CreditorService(new CreditorRepository(), new ReportRepository()),
);

export const getByReport = middy(controller.getByReport)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
