import * as middy from 'middy';
import { doNotWaitForEmptyEventLoop } from 'middy/middlewares';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { UserController } from './user.controller';
import { UserRepository } from './user.repository';
import { UserService } from './user.service';

const repository: UserRepository = new UserRepository();
const service: UserService = new UserService(repository);
const controller: UserController = new UserController(service);

export const createMe = middy(controller.createMe)
  .use(
    doNotWaitForEmptyEventLoop({
      runOnError: true,
      runOnBefore: true,
      runOnAfter: true,
    }),
  )
  .use(sequelizeMiddleware())
  .use(onErrorMiddleware());
export const getMe = middy(controller.getMe)
  .use(
    doNotWaitForEmptyEventLoop({
      runOnError: true,
      runOnBefore: true,
      runOnAfter: true,
    }),
  )
  .use(sequelizeMiddleware())
  .use(onErrorMiddleware());
export const updateMe = middy(controller.updateMe)
  .use(
    doNotWaitForEmptyEventLoop({
      runOnError: true,
      runOnBefore: true,
      runOnAfter: true,
    }),
  )
  .use(sequelizeMiddleware())
  .use(onErrorMiddleware());
export const destroyMe = middy(controller.destroyMe)
  .use(
    doNotWaitForEmptyEventLoop({
      runOnError: true,
      runOnBefore: true,
      runOnAfter: true,
    }),
  )
  .use(sequelizeMiddleware())
  .use(onErrorMiddleware());

export const importCreditReport = middy(controller.importCreditReport)
  .use(
    doNotWaitForEmptyEventLoop({
      runOnError: true,
      runOnBefore: true,
      runOnAfter: true,
    }),
  )
  .use(sequelizeMiddleware())
  .use(onErrorMiddleware());
