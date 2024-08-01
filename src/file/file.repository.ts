import type { CreateOptions } from 'sequelize';

import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type { File, ValidatedFile } from './file.types';

export class FileRepository {
  public async create(
    data: ValidatedFile,
    options: CreateOptions = {},
  ): Promise<File> {
    const { File } = SequelizeConnectionBuilder.models;
    let response = null;

    try {
      response = await File.create(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
    return response?.toJSON();
  }

  public async get(where: { [key: string]: any }): Promise<File> {
    const { File } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await File.findOne({
        where,
      });
    } catch (e) {
      console.log(e);
    }
    return response?.toJSON();
  }

  public async list(where: { [key: string]: any }): Promise<File[]> {
    const { File } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await File.findAll({
        where,
      });
    } catch (e) {
      console.log(e);
    }
    return response?.map((r: any) => r.toJSON());
  }

  public async delete(where: { [key: string]: any }): Promise<File> {
    const { File } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await File.destroy({
        where,
      });
    } catch (e) {
      console.log(e);
    }
    return response;
  }
}
