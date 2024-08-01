import * as middy from 'middy';

import { onErrorMiddleware, sequelizeMiddleware } from '../../middlewares';
import { S3Service } from '../../shared/s3.service';
import { FileController } from './file.controller';
import { FileRepository } from './file.repository';
import { FileService } from './file.service';

const controller = new FileController(
  new S3Service(),
  new FileService(new FileRepository()),
);

export const createMine = middy(controller.createMine)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
export const listMine = middy(controller.listMine)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
export const deleteMine = middy(controller.deleteMine)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
export const getMyS3PutObjectSignedUrl = middy(
  controller.getMyS3PutObjectSignedUrl,
)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
export const getS3GetObjectSignedUrl = middy(controller.getS3GetObjectSignedUrl)
  .use(onErrorMiddleware())
  .use(sequelizeMiddleware());
