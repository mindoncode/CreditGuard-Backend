import type { BulkCreateOptions } from 'sequelize';

import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type {
  DisputeAccount,
  ValidatedDisputeAccount,
} from './dispute-account.types';

export class DisputeAccountRepository {
  public async bulkCreate(
    data: ValidatedDisputeAccount[],
    options: BulkCreateOptions = {},
  ): Promise<DisputeAccount[]> {
    const { DisputeAccount } = SequelizeConnectionBuilder.models;
    let response = null;

    try {
      response = await DisputeAccount.bulkCreate(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
    return response.map((item: any) => item?.toJSON());
  }
}
