import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { ReportRepository } from '../report/report.repository';
import { CustomerStatementController } from './customerStatement.controller';
import { CustomerStatementRepository } from './customerStatement.repository';
import { CustomerStatementService } from './customerStatement.service';

const controller: CustomerStatementController = new CustomerStatementController(
  new CustomerStatementService(
    new CustomerStatementRepository(),
    new ReportRepository(),
  ),
);

export const getByReport = middy(controller.getByReport)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
