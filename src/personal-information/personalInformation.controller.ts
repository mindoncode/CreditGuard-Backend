import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ErrorCode } from '../../shared/error-codes';
import { ResponseBuilder } from '../../shared/response-builder';
import type { PersonalInformationService } from './personalInformation.service';
import type {
  GetPersonalInformationResult,
  PersonalInformation,
} from './personalInformation.types';
import { PersonalInformationResponseEntity } from './personalInformation.types';

export class PersonalInformationController {
  public constructor(private readonly service: PersonalInformationService) {}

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

    const personalInformation: PersonalInformation[] =
      await this.service.getByReport(reportId, claims.sub);

    return ResponseBuilder.ok<GetPersonalInformationResult>(
      {
        data: personalInformation.map(
          (pi: PersonalInformation) =>
            new PersonalInformationResponseEntity(pi, 'me'),
        ),
      },
      callback,
    );
  };
}
