import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { EmailController } from './email.controller';

const controller: EmailController = new EmailController();

export const sendEmail = middy(controller.sendEmail)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
