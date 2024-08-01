import type { CreateOptions } from 'sequelize';
import type { BulkCreateOptions } from 'sequelize/types/model';

import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type { Summary, ValidatedSummary } from './summary.types';

export class SummaryRepository {
  public async create(
    data: ValidatedSummary,
    options: CreateOptions = {},
  ): Promise<void> {
    const { Summary } = SequelizeConnectionBuilder.models;

    try {
      await Summary.create(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async bulkCreate(
    data: ValidatedSummary[],
    options: BulkCreateOptions = {},
  ): Promise<void> {
    const { Summary } = SequelizeConnectionBuilder.models;

    try {
      await Summary.bulkCreate(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async get(where: { [key: string]: any }): Promise<Summary[]> {
    const { Summary } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await Summary.findAll({
        where,
      });
    } catch (e) {
      console.log(e);
    }
    return response?.map((item: any) => item?.toJSON());
  }
}
