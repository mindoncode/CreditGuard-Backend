import * as middy from 'middy';
import { doNotWaitForEmptyEventLoop } from 'middy/middlewares';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { ProtectionLevelController } from './protectionLevel.controller';
import { ProtectionLevelRepository } from './protectionLevel.repository';
import { ProtectionLevelService } from './protectionLevel.service';

const repository: ProtectionLevelRepository = new ProtectionLevelRepository();
const service: ProtectionLevelService = new ProtectionLevelService(repository);
const controller: ProtectionLevelController = new ProtectionLevelController(
  service,
);

export const getProtectionLevel = middy(controller.getProtectionLevel)
  .use(
    doNotWaitForEmptyEventLoop({
      runOnError: true,
      runOnBefore: true,
      runOnAfter: true,
    }),
  )
  .use(sequelizeMiddleware())
  .use(onErrorMiddleware());
export const upsertProtectionLevel = middy(controller.upsertProtectionLevel)
  .use(
    doNotWaitForEmptyEventLoop({
      runOnError: true,
      runOnBefore: true,
      runOnAfter: true,
    }),
  )
  .use(sequelizeMiddleware())
  .use(onErrorMiddleware());
