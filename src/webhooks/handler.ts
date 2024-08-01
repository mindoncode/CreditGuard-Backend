import * as middy from 'middy';

import { decodeJWSMiddleware, sequelizeMiddleware } from '../../middlewares';
import { UserRepository } from '../user/user.repository';
import { UserService } from '../user/user.service';
import { BitdefenderWebhooksController } from './bitdefender.controller';
import { StripeWebhooksController } from './stripe.controller';

const stripeWebhooksController = new StripeWebhooksController();
const bitdefenderWebhooksController = new BitdefenderWebhooksController(
  new UserService(new UserRepository()),
);

export const stripeWebhook = middy(stripeWebhooksController.webhook).use(
  sequelizeMiddleware(),
);
export const bitdefenderWebhook = middy(bitdefenderWebhooksController.webhook)
  .use(decodeJWSMiddleware())
  .use(sequelizeMiddleware());
