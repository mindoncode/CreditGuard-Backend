import type { CreateOptions } from 'sequelize';
import type { BulkCreateOptions } from 'sequelize/types/model';

import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type { Inquiry, ValidatedInquiry } from './inquiry.types';

export class InquiryRepository {
  public async create(
    data: ValidatedInquiry,
    options: CreateOptions = {},
  ): Promise<void> {
    const { Inquiry } = SequelizeConnectionBuilder.models;

    try {
      await Inquiry.create(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async bulkCreate(
    data: ValidatedInquiry[],
    options: BulkCreateOptions = {},
  ): Promise<void> {
    const { Inquiry } = SequelizeConnectionBuilder.models;

    try {
      await Inquiry.bulkCreate(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async get(where: { [key: string]: any }): Promise<Inquiry[]> {
    const { Inquiry } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await Inquiry.findAll({
        where,
      });
    } catch (e) {
      console.log(e);
    }
    return response?.map((item: any) => item?.toJSON());
  }
}
