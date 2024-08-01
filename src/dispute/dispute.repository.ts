import type { CreateOptions } from 'sequelize';

import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type { Dispute, ValidatedDispute } from './dispute.types';

export class DisputeRepository {
  public async create(
    data: ValidatedDispute,
    options: CreateOptions = {},
  ): Promise<Dispute> {
    const { Dispute } = SequelizeConnectionBuilder.models;
    let response = null;

    try {
      response = await Dispute.create(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
    return response?.toJSON();
  }

  public async get(where: { [key: string]: any }): Promise<Dispute> {
    const {
      Dispute,
      DisputeReason,
      DisputeAccount,
      DisputeRound,
      DisputeLetter,
    } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await Dispute.findOne({
        where,
        include: [
          {
            model: DisputeReason,
            as: 'disputeReasons',
            include: [{ model: DisputeAccount, as: 'disputeAccounts' }],
          },
          {
            model: DisputeRound,
            as: 'disputeRounds',
            include: [{ model: DisputeLetter, as: 'disputeLetters' }],
          },
        ],
      });
    } catch (e) {
      console.log(e);
    }
    return response?.toJSON();
  }

  public async list(where: { [key: string]: any }): Promise<Dispute[]> {
    const { Dispute, DisputeReason, DisputeAccount, DisputeRound } =
      SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await Dispute.findAll({
        where,
        include: [
          {
            model: DisputeReason,
            as: 'disputeReasons',
            include: [{ model: DisputeAccount, as: 'disputeAccounts' }],
          },
          { model: DisputeRound, as: 'disputeRounds' },
        ],
      });
    } catch (e) {
      console.log(e);
    }
    return response?.map((r: any) => r.toJSON());
  }
}
