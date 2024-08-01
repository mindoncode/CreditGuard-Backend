import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { UserRepository } from '../user/user.repository';
import { UserService } from '../user/user.service';
import { IdentityIqController } from './identityIq.controller';
import { IdentityIqService } from './identityIq.service';

const controller: IdentityIqController = new IdentityIqController(
  new IdentityIqService(),
  new UserService(new UserRepository()),
);

export const getPartnerToken = middy(controller.getPartnerToken)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
export const getMemberToken = middy(controller.getMemberToken)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
