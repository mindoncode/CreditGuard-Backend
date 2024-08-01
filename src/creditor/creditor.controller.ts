import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ErrorCode } from '../../shared/error-codes';
import { ResponseBuilder } from '../../shared/response-builder';
import type { CreditorService } from './creditor.service';
import type { Creditor, GetCreditorsResult } from './creditor.types';
import { CreditorResponseEntity } from './creditor.types';

export class CreditorController {
  public constructor(private readonly service: CreditorService) {}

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

    const creditors: Creditor[] = await this.service.getByReport(
      reportId,
      claims.sub,
    );

    return ResponseBuilder.ok<GetCreditorsResult>(
      {
        data: creditors.map(
          (creditor: Creditor) => new CreditorResponseEntity(creditor, 'me'),
        ),
      },
      callback,
    );
  };
}
