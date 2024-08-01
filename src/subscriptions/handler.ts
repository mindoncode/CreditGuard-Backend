import * as middy from 'middy';
import { doNotWaitForEmptyEventLoop } from 'middy/middlewares';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { UserRepository } from '../user/user.repository';
import { UserService } from '../user/user.service';
import { SubscriptionController } from './subscription.controller';
import { SubscriptionRepository } from './subscription.repository';
import { SubscriptionService } from './subscription.service';

const userService: UserService = new UserService(new UserRepository());
const service: SubscriptionService = new SubscriptionService(
  userService,
  new SubscriptionRepository(),
);
const controller: SubscriptionController = new SubscriptionController(service);

export const get = middy(controller.get)
  .use(
    doNotWaitForEmptyEventLoop({
      runOnError: true,
      runOnBefore: true,
      runOnAfter: true,
    }),
  )
  .use(sequelizeMiddleware())
  .use(onErrorMiddleware());
export const createCustomerPortalSession = middy(
  controller.createCustomerPortalSession,
)
  .use(
    doNotWaitForEmptyEventLoop({
      runOnError: true,
      runOnBefore: true,
      runOnAfter: true,
    }),
  )
  .use(sequelizeMiddleware())
  .use(onErrorMiddleware());
export const createCheckoutSession = middy(controller.createCheckoutSession)
  .use(
    doNotWaitForEmptyEventLoop({
      runOnError: true,
      runOnBefore: true,
      runOnAfter: true,
    }),
  )
  .use(sequelizeMiddleware())
  .use(onErrorMiddleware());
export const endSubscriptionTrial = middy(controller.endSubscriptionTrial)
  .use(
    doNotWaitForEmptyEventLoop({
      runOnError: true,
      runOnBefore: true,
      runOnAfter: true,
    }),
  )
  .use(sequelizeMiddleware())
  .use(onErrorMiddleware());
