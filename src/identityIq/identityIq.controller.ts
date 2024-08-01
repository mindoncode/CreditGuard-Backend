import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ErrorCode } from '../../shared/error-codes';
import { ResponseBuilder } from '../../shared/response-builder';
import type { UserService } from '../user/user.service';
import type { IdentityIqService } from './identityIq.service';
import type { GetIdentityIqPartnerToken } from './identityIq.types';

export class IdentityIqController {
  public constructor(
    private readonly identityIqService: IdentityIqService,
    public readonly userService: UserService,
  ) {}

  public getPartnerToken: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const partnerTokenResponse = await this.identityIqService.getPartnerToken();

    if (!partnerTokenResponse) {
      return ResponseBuilder.notFound(
        ErrorCode.NotFound,
        'Partner token not found',
        callback,
      );
    }

    return ResponseBuilder.ok<GetIdentityIqPartnerToken>(
      {
        data: partnerTokenResponse,
      },
      callback,
    );
  };

  public getMemberToken: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    const user = await this.userService.get({ id: claims.sub });

    const memberTokenResponse = await this.identityIqService.getMemberToken({
      memberEmail: user.email,
    });

    if (!memberTokenResponse) {
      return ResponseBuilder.notFound(
        ErrorCode.NotFound,
        'Member token not found',
        callback,
      );
    }

    return ResponseBuilder.ok<GetIdentityIqPartnerToken>(
      {
        data: memberTokenResponse,
      },
      callback,
    );
  };
}
