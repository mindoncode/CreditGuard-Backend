import type { CreateOptions } from 'sequelize';

import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type { Report, ValidatedReport } from './report.types';

export class ReportRepository {
  public async create(
    data: ValidatedReport,
    options: CreateOptions = {},
  ): Promise<Report> {
    const { Report } = SequelizeConnectionBuilder.models;
    let response = null;

    try {
      response = await Report.create(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
    return response?.toJSON();
  }

  public async get(where: { [key: string]: any }): Promise<Report> {
    const { Report } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await Report.findOne({
        where,
      });
    } catch (e) {
      console.log(e);
    }
    return response?.toJSON();
  }

  public async getLatest(where: {
    [key: string]: string | number;
  }): Promise<Report> {
    const { Report } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await Report.findOne({
        where,
        order: [['createdAt', 'DESC']],
      });
    } catch (e) {
      console.log(e);
    }
    return response?.toJSON();
  }

  public async list(
    where: {
      [key: string]: any;
    },
    offset: number,
    limit: number,
    orderBy: 'createdAt' | 'updatedAt' = 'createdAt',
    order: 'ASC' | 'DESC' = 'DESC',
  ): Promise<{ count: number; rows: Report[] }> {
    const { Report } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await Report.findAndCountAll({
        where,
        order: [[orderBy, order]],
        offset,
        limit,
      });
    } catch (e) {
      console.log(e);
    }
    return {
      count: response?.count,
      rows: response?.rows.map((obj: any) => obj.toJSON()),
    };
  }
}
