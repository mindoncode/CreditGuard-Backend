import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { ReportRepository } from '../report/report.repository';
import { PersonalInformationController } from './personalInformation.controller';
import { PersonalInformationRepository } from './personalInformation.repository';
import { PersonalInformationService } from './personalInformation.service';

const controller: PersonalInformationController =
  new PersonalInformationController(
    new PersonalInformationService(
      new PersonalInformationRepository(),
      new ReportRepository(),
    ),
  );

export const getByReport = middy(controller.getByReport)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
