import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ErrorCode } from '../../shared/error-codes';
import { ResponseBuilder } from '../../shared/response-builder';
import type { InquiryService } from './inquiry.service';
import type { GetInquiriesResult, Inquiry } from './inquiry.types';
import { InquiryResponseEntity } from './inquiry.types';

export class InquiryController {
  public constructor(private readonly service: InquiryService) {}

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

    const inquiries: Inquiry[] = await this.service.getByReport(
      reportId,
      claims.sub,
    );

    return ResponseBuilder.ok<GetInquiriesResult>(
      {
        data: inquiries.map(
          (inquiry: Inquiry) => new InquiryResponseEntity(inquiry, 'me'),
        ),
      },
      callback,
    );
  };
}
