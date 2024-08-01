import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { HealthController } from './health.controller';

const controller: HealthController = new HealthController();

export const healthCheck = middy(controller.healthCheck)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
