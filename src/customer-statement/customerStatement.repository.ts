import type { CreateOptions } from 'sequelize';
import type { BulkCreateOptions } from 'sequelize/types/model';

import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type {
  CustomerStatement,
  ValidatedCustomerStatement,
} from './customerStatement.types';

export class CustomerStatementRepository {
  public async create(
    data: ValidatedCustomerStatement,
    options: CreateOptions = {},
  ): Promise<void> {
    const { CustomerStatement } = SequelizeConnectionBuilder.models;

    try {
      await CustomerStatement.create(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async bulkCreate(
    data: ValidatedCustomerStatement[],
    options: BulkCreateOptions = {},
  ): Promise<void> {
    const { CustomerStatement } = SequelizeConnectionBuilder.models;

    try {
      await CustomerStatement.bulkCreate(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async get(where: {
    [key: string]: any;
  }): Promise<CustomerStatement[]> {
    const { CustomerStatement } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await CustomerStatement.findAll({
        where,
      });
    } catch (e) {
      console.log(e);
    }
    return response?.map((item: any) => item?.toJSON());
  }
}
