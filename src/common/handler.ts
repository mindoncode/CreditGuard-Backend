import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { CommonController } from './common.controller';

const controller: CommonController = new CommonController();

export const invalidate = middy(controller.invalidate)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
