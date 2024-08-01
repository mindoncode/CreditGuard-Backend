import type { CreateOptions } from 'sequelize';

import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type {
  DisputeLetter,
  ValidatedDisputeLetter,
} from './dispute-letter.types';

export class DisputeLetterRepository {
  public async create(
    data: ValidatedDisputeLetter,
    options: CreateOptions = {},
  ): Promise<DisputeLetter> {
    const { DisputeLetter } = SequelizeConnectionBuilder.models;
    let response = null;

    try {
      response = await DisputeLetter.create(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
    return response?.toJSON();
  }

  public async get(where: { [key: string]: any }): Promise<DisputeLetter> {
    const { DisputeLetter } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await DisputeLetter.findOne({
        where,
      });
    } catch (e) {
      console.log(e);
    }
    return response?.toJSON();
  }

  public async list(where: { [key: string]: any }): Promise<DisputeLetter[]> {
    const { DisputeLetter } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await DisputeLetter.findAll({
        where,
      });
    } catch (e) {
      console.log(e);
    }
    return response?.map((r: any) => r.toJSON());
  }

  public async addLetter(
    data: { letterSections: object; letter: string },
    where: { [key: string]: any },
  ): Promise<void> {
    const { DisputeLetter } = SequelizeConnectionBuilder.models;
    try {
      await DisputeLetter.update(data, {
        where,
      });
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }
}
