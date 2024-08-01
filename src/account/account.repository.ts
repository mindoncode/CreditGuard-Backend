import type { CreateOptions } from 'sequelize';
import type { BulkCreateOptions } from 'sequelize/types/model';

import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type { Account, ValidatedAccount } from './account.types';

export class AccountRepository {
  public async create(
    data: ValidatedAccount,
    options: CreateOptions = {},
  ): Promise<void> {
    const { Account } = SequelizeConnectionBuilder.models;

    try {
      await Account.create(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async bulkCreate(
    data: ValidatedAccount[],
    options: BulkCreateOptions = {},
  ): Promise<void> {
    const { Account } = SequelizeConnectionBuilder.models;

    try {
      await Account.bulkCreate(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async get(where: { [key: string]: any }): Promise<Account[]> {
    const { Account } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await Account.findAll({
        where,
      });
    } catch (e) {
      console.log(e);
    }
    return response?.map((item: any) => item?.toJSON());
  }

  public async list(
    where: { [key: string]: any },
    order?: [string[]],
  ): Promise<Account[]> {
    const { Account } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await Account.findAll({
        where,
        order,
      });
    } catch (e) {
      console.log(e);
    }
    return response?.map((item: any) => item?.toJSON());
  }
}
