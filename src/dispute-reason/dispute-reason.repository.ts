import type { BulkCreateOptions } from 'sequelize';

import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type {
  DisputeReason,
  ValidatedDisputeReason,
} from './dispute-reason.types';

export class DisputeReasonRepository {
  public async bulkCreate(
    data: ValidatedDisputeReason[],
    options: BulkCreateOptions = {},
  ): Promise<DisputeReason[]> {
    const { DisputeReason } = SequelizeConnectionBuilder.models;
    let response = null;

    try {
      response = await DisputeReason.bulkCreate(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
    return response.map((item: any) => item?.toJSON());
  }
}
