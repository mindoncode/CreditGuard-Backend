import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type { Subscription } from './subscription.types';

export class SubscriptionRepository {
  public async create(data: {
    [key: string]: string | boolean | number | null;
  }): Promise<void> {
    const { Subscription } = SequelizeConnectionBuilder.models;

    try {
      await Subscription.create(data);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async upsert(data: {
    [key: string]: string | boolean | number | object | null;
  }): Promise<void> {
    const { Subscription } = SequelizeConnectionBuilder.models;

    try {
      await Subscription.upsert(data, {
        conflictFields: ['user_id'],
      });
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async get(where: { userId: string }): Promise<Subscription> {
    const { Subscription } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await Subscription.findOne({
        where,
      });
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
    return response?.toJSON();
  }

  public async update(
    data: {
      [key: string]: string | boolean | number | null;
    },
    where: {
      id: string;
    },
  ): Promise<void> {
    const { Subscription } = SequelizeConnectionBuilder.models;
    try {
      await Subscription.update(data, {
        where,
      });
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async delete(where: { id: string }): Promise<void> {
    const { Subscription } = SequelizeConnectionBuilder.models;
    try {
      await Subscription.destroy({
        where,
      });
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }
}
