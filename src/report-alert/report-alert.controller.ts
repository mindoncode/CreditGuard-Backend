import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ErrorCode } from '../../shared/error-codes';
import { ResponseBuilder } from '../../shared/response-builder';
import type { ReportAlertService } from './report-alert.service';
import type { ListReportAlertsResult, ReportAlert } from './report-alert.types';
import { ReportAlertResponseEntity } from './report-alert.types';

export class ReportAlertController {
  public constructor(private readonly service: ReportAlertService) {}

  public getByReport: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;
    const reportId = Number(event.pathParameters?.reportId ?? '0');

    if (!reportId) {
      return ResponseBuilder.badRequest(
        ErrorCode.BadRequest,
        'missing/invalid report id',
        callback,
      );
    }

    const reportAlerts: ReportAlert[] = await this.service.getByReport(
      reportId,
      claims.sub,
    );

    return ResponseBuilder.ok<ListReportAlertsResult>(
      {
        data: reportAlerts.map(
          (reportAlert: ReportAlert) =>
            new ReportAlertResponseEntity(reportAlert, 'reportAlert'),
        ),
      },
      callback,
    );
  };

  public list: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    const reportAlerts: ReportAlert[] = await this.service.list(claims.sub);

    return ResponseBuilder.ok<ListReportAlertsResult>(
      {
        data: reportAlerts.map(
          (reportAlert: ReportAlert) =>
            new ReportAlertResponseEntity(reportAlert, 'reportAlert'),
        ),
      },
      callback,
    );
  };
}
