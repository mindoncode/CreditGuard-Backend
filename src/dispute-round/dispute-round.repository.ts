import type { CreateOptions } from 'sequelize';

import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type {
  DisputeRound,
  ValidatedDisputeRound,
} from './dispute-round.types';

export class DisputeRoundRepository {
  public async create(
    data: ValidatedDisputeRound,
    options: CreateOptions = {},
  ): Promise<DisputeRound> {
    const { DisputeRound } = SequelizeConnectionBuilder.models;
    let response = null;

    try {
      response = await DisputeRound.create(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
    return response.toJSON();
  }

  public async update(
    data: {
      [key: string]: any;
    },
    where: { id: string },
  ): Promise<void> {
    const { DisputeRound } = SequelizeConnectionBuilder.models;
    try {
      await DisputeRound.update(data, {
        where,
      });
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async get(where: { [key: string]: any }): Promise<DisputeRound> {
    const { DisputeRound } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await DisputeRound.findOne({
        where,
      });
    } catch (e) {
      console.log(e);
    }
    return response?.toJSON();
  }
}
