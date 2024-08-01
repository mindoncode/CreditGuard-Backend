import type { CreateOptions } from 'sequelize';
import type { BulkCreateOptions } from 'sequelize/types/model';

import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import { SequelizeConnectionBuilder } from '../../shared/sequelize-connection-builder';
import type { ReportAlert, ValidatedReportAlert } from './report-alert.types';

export class ReportAlertRepository {
  public async create(
    data: ValidatedReportAlert,
    options: CreateOptions = {},
  ): Promise<void> {
    const { ReportAlert } = SequelizeConnectionBuilder.models;

    try {
      await ReportAlert.create(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async bulkCreate(
    data: ValidatedReportAlert[],
    options: BulkCreateOptions = {},
  ): Promise<void> {
    const { ReportAlert } = SequelizeConnectionBuilder.models;

    try {
      await ReportAlert.bulkCreate(data, options);
    } catch (error: any) {
      console.error('[ REPO ERROR ]', error);
      throw new InternalServerErrorResult(ErrorCode.Unknown, error.message);
    }
  }

  public async get(where: { [key: string]: any }): Promise<ReportAlert[]> {
    const { ReportAlert } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      response = await ReportAlert.findAll({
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
  ): Promise<ReportAlert[]> {
    const { ReportAlert, Report } = SequelizeConnectionBuilder.models;
    let response = null;
    try {
      const { userId, ...query } = where;
      response = await ReportAlert.findAll({
        where: query,
        order,
        ...(userId
          ? {
              include: [
                {
                  model: Report,
                  as: 'report',
                  where: { userId },
                  attributes: ['id', 'date'],
                  required: true,
                },
              ],
            }
          : {}),
      });
    } catch (e) {
      console.log(e);
    }
    return response?.map((item: any) => item?.toJSON());
  }
}
