import { ErrorCode } from '../../shared/error-codes';
import { NotFoundResult } from '../../shared/errors';
import type { ProtectionLevelRepository } from './protectionLevel.repository';
import type {
  ProtectionLevel,
  ValidatedProtectionLevel,
} from './protectionLevel.types';

export class ProtectionLevelService {
  public constructor(private readonly repo: ProtectionLevelRepository) {}

  public async get(where: { userId: string }): Promise<ProtectionLevel> {
    const protectionLevel: ProtectionLevel = await this.repo.get(where);
    if (!protectionLevel) {
      throw new NotFoundResult(ErrorCode.NotFound, `data not found`);
    }
    return protectionLevel;
  }

  public async upsert(data: ValidatedProtectionLevel): Promise<void> {
    await this.repo.upsert(data);
  }
}
