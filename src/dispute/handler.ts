import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { DisputeAccountRepository } from '../dispute-account/dispute-account.repository';
import { DisputeReasonRepository } from '../dispute-reason/dispute-reason.repository';
import { DisputeRoundRepository } from '../dispute-round/dispute-round.repository';
import { DisputeController } from './dispute.controller';
import { DisputeRepository } from './dispute.repository';
import { DisputeService } from './dispute.service';

const controller: DisputeController = new DisputeController(
  new DisputeService(
    new DisputeRepository(),
    new DisputeReasonRepository(),
    new DisputeAccountRepository(),
    new DisputeRoundRepository(),
  ),
);

export const create = middy(controller.create)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
export const get = middy(controller.get)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
export const listMine = middy(controller.listMine)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
