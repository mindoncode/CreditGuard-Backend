import type { DisputeLetterRepository } from './dispute-letter.repository';
import type {
  DisputeLetter,
  ValidatedDisputeLetter,
} from './dispute-letter.types';

export class DisputeLetterService {
  public constructor(
    private readonly disputeLetterRepository: DisputeLetterRepository,
  ) {}

  public async create(data: ValidatedDisputeLetter): Promise<DisputeLetter> {
    return this.disputeLetterRepository.create(data);
  }

  public async get(id: number): Promise<DisputeLetter> {
    return this.disputeLetterRepository.get({ id });
  }

  public async listByDisputeRoundId(
    disputeRoundId: string,
    where?: { [key: string]: any },
  ): Promise<DisputeLetter[]> {
    return this.disputeLetterRepository.list({ disputeRoundId, ...where });
  }

  public async addLetter(
    data: { letterSections: object; letter: string; status: string },
    where: { [key: string]: any },
  ): Promise<void> {
    return this.disputeLetterRepository.addLetter(data, where);
  }
}
