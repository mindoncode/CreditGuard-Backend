import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ErrorCode } from '../../shared/error-codes';
import { ResponseBuilder } from '../../shared/response-builder';
import type { CreditScoreService } from './creditScore.service';
import type {
  CreditScore,
  GetCreditScoresResult,
  ListCreditScoresResult,
} from './creditScore.types';
import { CreditScoreResponseEntity } from './creditScore.types';

export class CreditScoreController {
  public constructor(private readonly service: CreditScoreService) {}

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

    const creditScores: CreditScore[] = await this.service.getByReport(
      reportId,
      claims.sub,
    );

    return ResponseBuilder.ok<GetCreditScoresResult>(
      {
        data: creditScores.map(
          (creditScore: CreditScore) =>
            new CreditScoreResponseEntity(creditScore, 'me'),
        ),
      },
      callback,
    );
  };

  public listCreditScores: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    const creditScores: CreditScore[] = await this.service.listScores(
      claims.sub,
    );

    return ResponseBuilder.ok<ListCreditScoresResult>(
      {
        data: creditScores,
      },
      callback,
    );
  };
}
