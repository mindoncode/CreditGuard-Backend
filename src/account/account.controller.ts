import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ErrorCode } from '../../shared/error-codes';
import { ResponseBuilder } from '../../shared/response-builder';
import type { AccountService } from './account.service';
import type { Account, GetAccountResult } from './account.types';
import { AccountResponseEntity } from './account.types';

export class AccountController {
  public constructor(private readonly service: AccountService) {}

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

    const accounts: Account[] = await this.service.getByReport(
      reportId,
      claims.sub,
    );

    return ResponseBuilder.ok<GetAccountResult>(
      {
        data: accounts.map(
          (account: Account) => new AccountResponseEntity(account, 'me'),
        ),
      },
      callback,
    );
  };
}
