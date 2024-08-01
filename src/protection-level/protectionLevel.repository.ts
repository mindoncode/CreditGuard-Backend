import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type {
  ProtectionLevel,
  ValidatedProtectionLevel,
} from './protectionLevel.types';

export class ProtectionLevelRepository {
  public async get(where: { userId: string }): Promise<ProtectionLevel> {
    const { ProtectionLevel } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await ProtectionLevel.findByPk(where.userId);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
    return response?.toJSON();
  }

  public async upsert(data: ValidatedProtectionLevel): Promise<void> {
    const { ProtectionLevel } = SequelizeConnectionBuilder.models;

    try {
      await ProtectionLevel.upsert(data);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }
}
