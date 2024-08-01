import type { CreateOptions } from 'sequelize';
import type { BulkCreateOptions } from 'sequelize/types/model';

import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type {
  PersonalInformation,
  ValidatedPersonalInformation,
} from './personalInformation.types';

export class PersonalInformationRepository {
  public async create(
    data: ValidatedPersonalInformation,
    options: CreateOptions = {},
  ): Promise<void> {
    const { PersonalInformation } = SequelizeConnectionBuilder.models;

    try {
      await PersonalInformation.create(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async bulkCreate(
    data: ValidatedPersonalInformation[],
    options: BulkCreateOptions = {},
  ): Promise<void> {
    const { PersonalInformation } = SequelizeConnectionBuilder.models;

    try {
      await PersonalInformation.bulkCreate(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async get(where: {
    [key: string]: any;
  }): Promise<PersonalInformation[]> {
    const { PersonalInformation } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await PersonalInformation.findAll({
        where,
      });
    } catch (e) {
      console.log(e);
    }
    return response?.map((item: any) => item?.toJSON());
  }

  public async list(
    where: { [key: string]: any },
    order?: [string[]],
  ): Promise<PersonalInformation[]> {
    const { PersonalInformation } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await PersonalInformation.findAll({
        where,
        order,
      });
    } catch (e) {
      console.log(e);
    }
    return response?.map((item: any) => item?.toJSON());
  }
}
