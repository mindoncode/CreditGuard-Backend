import * as middy from 'middy';
import { doNotWaitForEmptyEventLoop } from 'middy/middlewares';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { AddressController } from './address.controller';
import { AddressRepository } from './address.repository';
import { AddressService } from './address.service';

const repository: AddressRepository = new AddressRepository();
const service: AddressService = new AddressService(repository);
const controller: AddressController = new AddressController(service);

export const create = middy(controller.create)
  .use(
    doNotWaitForEmptyEventLoop({
      runOnError: true,
      runOnBefore: true,
      runOnAfter: true,
    }),
  )
  .use(sequelizeMiddleware())
  .use(onErrorMiddleware());
export const list = middy(controller.list)
  .use(
    doNotWaitForEmptyEventLoop({
      runOnError: true,
      runOnBefore: true,
      runOnAfter: true,
    }),
  )
  .use(sequelizeMiddleware())
  .use(onErrorMiddleware());
export const update = middy(controller.update)
  .use(
    doNotWaitForEmptyEventLoop({
      runOnError: true,
      runOnBefore: true,
      runOnAfter: true,
    }),
  )
  .use(sequelizeMiddleware())
  .use(onErrorMiddleware());
