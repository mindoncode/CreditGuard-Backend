import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { ReportRepository } from '../report/report.repository';
import { AccountController } from './account.controller';
import { AccountRepository } from './account.repository';
import { AccountService } from './account.service';

const controller: AccountController = new AccountController(
  new AccountService(new AccountRepository(), new ReportRepository()),
);

export const getByReport = middy(controller.getByReport)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
