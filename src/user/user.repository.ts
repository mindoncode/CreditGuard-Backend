import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type { User, ValidatedUser } from './user.types';

export class UserRepository {
  public async create(
    data: ValidatedUser & {
      stripeId: string | null;
    },
  ): Promise<User> {
    const { User } = SequelizeConnectionBuilder.models;
    let response = null;

    try {
      response = await User.create(data);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
    return response.toJSON();
  }

  public async get(where: {
    id?: string;
    email?: string;
    phone?: string;
    ssn?: string;
    stripeId?: string;
  }): Promise<User> {
    const { User } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await User.findOne({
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
      [key: string]: any;
    },
    where: { id: string },
  ): Promise<void> {
    const { User } = SequelizeConnectionBuilder.models;
    try {
      await User.update(data, {
        where,
      });
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async destroy(where: { id: string }): Promise<void> {
    const { User } = SequelizeConnectionBuilder.models;
    try {
      await User.destroy({
        where,
      });
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }
}
