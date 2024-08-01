import type { CreateOptions } from 'sequelize';
import type { BulkCreateOptions } from 'sequelize/types/model';

import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type { Creditor, ValidatedCreditor } from './creditor.types';

export class CreditorRepository {
  public async create(
    data: ValidatedCreditor,
    options: CreateOptions = {},
  ): Promise<void> {
    const { Creditor } = SequelizeConnectionBuilder.models;

    try {
      await Creditor.create(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async bulkCreate(
    data: ValidatedCreditor[],
    options: BulkCreateOptions = {},
  ): Promise<void> {
    const { Creditor } = SequelizeConnectionBuilder.models;

    try {
      await Creditor.bulkCreate(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async get(where: { [key: string]: any }): Promise<Creditor[]> {
    const { Creditor } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await Creditor.findAll({
        where,
      });
    } catch (e) {
      console.log(e);
    }
    return response?.map((item: any) => item?.toJSON());
  }
}
