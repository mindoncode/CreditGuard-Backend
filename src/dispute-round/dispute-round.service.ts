import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type { DisputeRoundRepository } from './dispute-round.repository';
import type {
  DisputeRound,
  ValidatedDisputeRoundStatus,
} from './dispute-round.types';

export class DisputeRoundService {
  public constructor(
    private readonly disputeRoundRepository: DisputeRoundRepository,
  ) {}

  public async get(where: { [key: string]: any }): Promise<DisputeRound> {
    const { Dispute, DisputeReason, DisputeAccount, DisputeRound } =
      SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await DisputeRound.findOne({
        where,
        include: [
          {
            model: Dispute,
            as: 'dispute',
            include: [
              {
                model: DisputeReason,
                as: 'disputeReasons',
                include: [{ model: DisputeAccount, as: 'disputeAccounts' }],
              },
            ],
          },
        ],
      });
    } catch (e) {
      console.log(e);
    }
    return response?.toJSON();
  }

  public async updateStatus(
    data: ValidatedDisputeRoundStatus,
    where: { id: string },
  ): Promise<DisputeRound> {
    await this.disputeRoundRepository.update(data, where);
    return this.disputeRoundRepository.get(where);
  }
}
