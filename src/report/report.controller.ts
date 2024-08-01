import env from '../../config/env';
import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ResponseBuilder } from '../../shared/response-builder';
import type { S3Service } from '../../shared/s3.service';
import { validatePaginationParams } from '../../shared/validator';
import type { ReportService } from './report.service';
import type {
  GetReportResult,
  ListReportsResult,
  Report,
} from './report.types';
import { ReportResponseEntity } from './report.types';

export class ReportController {
  public constructor(
    private readonly reportService: ReportService,
    private readonly s3Service: S3Service,
  ) {}

  public getLatestReport: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    const report: Report = await this.reportService.getLatestReport(claims.sub);

    return ResponseBuilder.ok<GetReportResult>(
      {
        data: new ReportResponseEntity(report, 'me'),
      },
      callback,
    );
  };

  public listMyReports: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    const { offset, limit, orderBy, order } = validatePaginationParams(event);

    const { count, rows } = await this.reportService.listMyReports(
      { userId: claims.sub },
      offset,
      limit,
      orderBy,
      order,
    );

    return ResponseBuilder.ok<ListReportsResult>(
      {
        data: {
          count,
          offset,
          limit,
          orderBy,
          order,
          reports: rows.map(
            (report: Report) => new ReportResponseEntity(report, 'me'),
          ),
        },
      },
      callback,
    );
  };

  public processReport: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    const body = JSON.parse(event.body ?? '{}');

    const objectContent = await this.s3Service.getObjectContent(
      env.STORAGE_BUCKET,
      body.s3Key,
    );
    const jsonContent = JSON.parse(objectContent);

    const reportId = await this.reportService.processCreditReport(
      claims.sub,
      body.s3Key,
      jsonContent[0],
      body.provider,
      body.type,
    );

    return ResponseBuilder.ok<any>({ reportId }, callback);
  };

  public processReportAlerts: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    // const claims = event.requestContext.authorizer?.claims;

    const body = JSON.parse(event.body ?? '{}');

    const alerts = await this.reportService.processCreditReportAlerts(
      body.current,
      body.prev,
    );

    return ResponseBuilder.ok<any>({ alerts }, callback);
  };
}
