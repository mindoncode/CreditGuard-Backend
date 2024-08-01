import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { DisputeRoundController } from './dispute-round.controller';
import { DisputeRoundRepository } from './dispute-round.repository';
import { DisputeRoundService } from './dispute-round.service';

const controller: DisputeRoundController = new DisputeRoundController(
  new DisputeRoundService(new DisputeRoundRepository()),
);

export const updateStatus = middy(controller.updateStatus)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
