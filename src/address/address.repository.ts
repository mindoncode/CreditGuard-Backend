import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type { Address, ValidatedAddress } from './address.types';

export class AddressRepository {
  public async create(data: ValidatedAddress): Promise<Address> {
    const { Address } = SequelizeConnectionBuilder.models;
    let response = null;

    try {
      response = await Address.create(data);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
    return response?.toJSON();
  }

  public async get(where: { id?: string; userId: string }): Promise<Address> {
    const { Address } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await Address.findOne({
        where,
      });
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
    return response.toJSON();
  }

  public async list(where: { userId: string }): Promise<Array<Address>> {
    const { Address } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await Address.findAll({
        where,
      });
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
    return response.map((obj: any) => obj.toJSON());
  }

  public async update(
    data: ValidatedAddress,
    where: {
      id: string;
      userId: string;
    },
  ): Promise<void> {
    const { Address } = SequelizeConnectionBuilder.models;
    try {
      await Address.update(data, {
        where,
      });
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async destroy(where: { id: string; userId: string }): Promise<void> {
    const { Address } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await Address.destroy({
        where,
      });
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
    return response;
  }
}
