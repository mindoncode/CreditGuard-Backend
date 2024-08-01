import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ErrorCode } from '../../shared/error-codes';
import { ResponseBuilder } from '../../shared/response-builder';
import type { SummaryService } from './summary.service';
import type { GetSummariesResult, Summary } from './summary.types';
import { SummaryResponseEntity } from './summary.types';

export class SummaryController {
  public constructor(private readonly service: SummaryService) {}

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

    const summaries: Summary[] = await this.service.getByReport(
      reportId,
      claims.sub,
    );

    return ResponseBuilder.ok<GetSummariesResult>(
      {
        data: summaries.map(
          (summary: Summary) => new SummaryResponseEntity(summary, 'me'),
        ),
      },
      callback,
    );
  };
}
