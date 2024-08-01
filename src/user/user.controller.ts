import axios from 'axios';

import env from '../../config/env';
import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
  GenericResponse,
} from '../../shared/api.interfaces';
import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import { ResponseBuilder } from '../../shared/response-builder';
import { IdentityIqService } from '../identityIq/identityIq.service';
import type { UserService } from './user.service';
import type {
  CreateUserResult,
  DestroyUserResult,
  GetUserResult,
  UpdateUserResult,
  User,
} from './user.types';
import { UserResponseEntity } from './user.types';
import { validateUser } from './user.validator';

export class UserController {
  public constructor(private readonly service: UserService) {}

  // TODO: create user by id route

  public createMe: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;
    const body = JSON.parse(event.body ?? '{}');

    const validatedUser = await validateUser({
      ...body,
      id: claims.sub,
    });

    const userCreated: User = await this.service.create(validatedUser);
    if (!userCreated) {
      throw new Error('Failed to create user');
    }

    const user: User = await this.service.get({ id: claims.sub });

    return ResponseBuilder.created<CreateUserResult>(
      {
        data: new UserResponseEntity(user, 'me'),
      },
      callback,
    );
  };

  public getMe: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    const user: User = await this.service.get({ id: claims.sub });

    return ResponseBuilder.ok<GetUserResult>(
      {
        data: new UserResponseEntity(user, 'me'),
      },
      callback,
    );
  };

  // TODO: get user by id route

  // TODO: list users route

  public updateMe: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;
    const body = JSON.parse(event.body ?? '{}');

    const validatedUser = await validateUser({
      ...body,
      id: claims.sub,
    });

    if (validatedUser.bureauCredentials?.length) {
      const { username, password, bureau } = validatedUser.bureauCredentials[0];
      const data = {
        user_id: claims.sub,
        username,
        password,
        last_four_digits: validatedUser.ssn.slice(-4),
      };

      const bureauEndpoints = {
        IdentityIQ: 'validate-identity-iq',
        SmartCredit: 'validate-smart-credit',
        PrivacyGuard: 'validate-privacy-guard',
      };

      if (bureauEndpoints[bureau]) {
        try {
          const response = await axios.post(
            `${env.SCRAPER_BASE_URL}/${bureauEndpoints[bureau]}`,
            data,
          );

          console.log(`[ ${bureau} Validation ]`, response.data?.status);

          if (response.data?.status !== 'valid') {
            throw new BadRequestResult(
              ErrorCode.BadRequest,
              `Invalid ${bureau} Credentials`,
            );
          }
        } catch (e) {
          console.log('[ ERROR ]', e);

          throw new BadRequestResult(
            ErrorCode.BadRequest,
            `Could not verify Credentials`,
          );
        }
      }

      console.log('here2');
    }

    const updatedUser: User = await this.service.update(validatedUser, {
      id: claims.sub,
    });

    return ResponseBuilder.ok<UpdateUserResult>(
      {
        data: new UserResponseEntity(updatedUser, 'me'),
      },
      callback,
    );
  };

  public destroyMe: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    await this.service.destroy({ id: claims.sub });

    return ResponseBuilder.ok<DestroyUserResult>(
      {
        data: null,
      },
      callback,
    );
  };

  public importCreditReport: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    const user: User = await this.service.get({ id: claims.sub });

    const bureauCredentials = user.bureauCredentials[0];

    if (!bureauCredentials) {
      throw new Error('No credentials found');
    }

    if (
      ['IdentityIQ', 'SmartCredit', 'PrivacyGuard'].includes(
        bureauCredentials.bureau,
      )
    ) {
      const bureauSlug = {
        IdentityIQ: 'identity-iq',
        SmartCredit: 'smart-credit',
        PrivacyGuard: 'privacy-guard',
      }[bureauCredentials.bureau];

      await fetch(`${env.SCRAPER_BASE_URL}/${bureauSlug}`, {
        method: 'POST',
        body: JSON.stringify({
          user_id: user.id,
          username: bureauCredentials.username,
          password: bureauCredentials.password,
          last_four_digits: user.ssn.slice(-4),
        }),
        headers: {
          'Content-type': 'application/json',
        },
      });
    } else if (bureauCredentials.bureau === 'AIIDPRO') {
      const identityIqService: IdentityIqService = new IdentityIqService();
      const memberToken = await identityIqService.getMemberToken({
        memberEmail: bureauCredentials.username,
      });
      await fetch(`${env.SCRAPER_BASE_URL}/identity-iq`, {
        method: 'POST',
        body: JSON.stringify({
          user_id: user.id,
          member_token: memberToken.accessToken,
        }),
        headers: {
          'Content-type': 'application/json',
        },
      });
    }

    return ResponseBuilder.ok<GenericResponse>(
      {
        data: {
          message: 'Success',
        },
      },
      callback,
    );
  };
}
