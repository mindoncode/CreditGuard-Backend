import { ErrorCode } from '../../shared/error-codes';
import { NotFoundResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type { DisputeAccountRepository } from '../dispute-account/dispute-account.repository';
import type { ValidatedDisputeAccount } from '../dispute-account/dispute-account.types';
import { validateDisputeAccountsArray } from '../dispute-account/dispute-account.validator';
import type { DisputeReasonRepository } from '../dispute-reason/dispute-reason.repository';
import type { ValidatedDisputeReason } from '../dispute-reason/dispute-reason.types';
import { validateDisputeReasonsArray } from '../dispute-reason/dispute-reason.validator';
import type { DisputeRoundRepository } from '../dispute-round/dispute-round.repository';
import type { ValidatedDisputeRound } from '../dispute-round/dispute-round.types';
import { validateDisputeRound } from '../dispute-round/dispute-round.validator';
import type { DisputeRepository } from './dispute.repository';
import type {
  Dispute,
  ValidatedDispute,
  ValidatedDisputeRequest,
} from './dispute.types';

export class DisputeService {
  public constructor(
    private readonly disputeRepository: DisputeRepository,
    private readonly disputeReasonRepository: DisputeReasonRepository,
    private readonly disputeAccountRepository: DisputeAccountRepository,
    private readonly disputeRoundRepository: DisputeRoundRepository,
  ) {}

  public async create(
    dispute: ValidatedDispute,
    data: ValidatedDisputeRequest,
  ): Promise<Dispute> {
    const { sequelize } = SequelizeConnectionBuilder;

    return sequelize.transaction(async (transaction) => {
      const disputeData = await this.disputeRepository.create(dispute, {
        transaction,
      });

      const disputeReasons: ValidatedDisputeReason[] =
        (await validateDisputeReasonsArray(
          data?.map(({ accounts: _accounts, ..._data }) => ({
            ..._data,
            disputeId: disputeData.id,
          })) || [],
        )) || [];

      const disputeReasonsData = await this.disputeReasonRepository.bulkCreate(
        disputeReasons,
        {
          transaction,
        },
      );

      for (let index = 0; index < disputeReasonsData.length; index++) {
        const disputeReason = disputeReasonsData[index];

        const disputeAccounts: ValidatedDisputeAccount[] =
          (await validateDisputeAccountsArray(
            data?.[index].accounts.map((account: any) => ({
              ...account,
              disputeReasonId: disputeReason.id,
            })) || [],
          )) || [];

        disputeReason.disputeAccounts =
          await this.disputeAccountRepository.bulkCreate(disputeAccounts, {
            transaction,
          });
      }

      const disputeRound: ValidatedDisputeRound = await validateDisputeRound({
        round: 1,
        disputeId: disputeData.id,
      });

      const disputeRoundData = await this.disputeRoundRepository.create(
        disputeRound,
        {
          transaction,
        },
      );

      return {
        ...disputeData,
        disputeReasons: disputeReasonsData,
        disputeRounds: [disputeRoundData],
      };
    });
  }

  public async get(where: {
    id: string;
    [key: string]: any;
  }): Promise<Dispute> {
    const dispute: Dispute = await this.disputeRepository.get(where);
    if (!dispute) {
      throw new NotFoundResult(
        ErrorCode.Unknown,
        `No dispute found for Dispute ID, ${where.id}`,
      );
    }
    return dispute;
  }

  public async list(where: { [key: string]: any }): Promise<Dispute[]> {
    return this.disputeRepository.list(where);
  }
}
