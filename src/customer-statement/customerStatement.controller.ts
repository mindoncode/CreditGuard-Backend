import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ErrorCode } from '../../shared/error-codes';
import { ResponseBuilder } from '../../shared/response-builder';
import type { CustomerStatementService } from './customerStatement.service';
import type {
  CustomerStatement,
  GetCustomerStatementsResult,
} from './customerStatement.types';
import { CustomerStatementResponseEntity } from './customerStatement.types';

export class CustomerStatementController {
  public constructor(private readonly service: CustomerStatementService) {}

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

    const customerStatements: CustomerStatement[] =
      await this.service.getByReport(reportId, claims.sub);

    return ResponseBuilder.ok<GetCustomerStatementsResult>(
      {
        data: customerStatements.map(
          (customerStatement: CustomerStatement) =>
            new CustomerStatementResponseEntity(customerStatement, 'me'),
        ),
      },
      callback,
    );
  };
}
