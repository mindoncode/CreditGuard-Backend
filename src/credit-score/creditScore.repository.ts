import type { CreateOptions } from 'sequelize';
import type { BulkCreateOptions } from 'sequelize/types/model';

import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type { CreditScore, ValidatedCreditScore } from './creditScore.types';

export class CreditScoreRepository {
  public async create(
    data: ValidatedCreditScore,
    options: CreateOptions = {},
  ): Promise<void> {
    const { CreditScore } = SequelizeConnectionBuilder.models;

    try {
      await CreditScore.create(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async bulkCreate(
    data: ValidatedCreditScore[],
    options: BulkCreateOptions = {},
  ): Promise<void> {
    const { CreditScore } = SequelizeConnectionBuilder.models;

    try {
      await CreditScore.bulkCreate(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async list(
    where: { [key: string]: any },
    order?: [string[]],
  ): Promise<CreditScore[]> {
    const { CreditScore, Report } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      const { userId, ...query } = where;
      response = await CreditScore.findAll({
        where: query,
        order,
        ...(userId
          ? {
              include: [
                {
                  model: Report,
                  as: 'report',
                  where: { userId },
                  attributes: ['id', 'date'],
                  required: true,
                },
              ],
              attributes: ['id', 'report_id', 'score', 'bureau'],
            }
          : {}),
      });
    } catch (e) {
      console.log(e);
    }
    return response?.map((item: any) => item?.toJSON());
  }
}
