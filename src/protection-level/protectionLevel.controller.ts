import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ResponseBuilder } from '../../shared/response-builder';
import type { ProtectionLevelService } from './protectionLevel.service';
import type {
  GetProtectionLevelResult,
  ProtectionLevel,
  UpsertProtectionLevelResult,
} from './protectionLevel.types';
import { ProtectionLevelResponseEntity } from './protectionLevel.types';
import { validateProtectionLevel } from './protectionLevel.validator';

export class ProtectionLevelController {
  public constructor(private readonly service: ProtectionLevelService) {}

  public getProtectionLevel: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    const protectionLevel: ProtectionLevel = await this.service.get({
      userId: claims.sub,
    });

    return ResponseBuilder.ok<GetProtectionLevelResult>(
      {
        data: new ProtectionLevelResponseEntity(protectionLevel, 'me'),
      },
      callback,
    );
  };

  public upsertProtectionLevel: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;
    const body = JSON.parse(event.body ?? '{}');

    const validatedProtectionLevel = await validateProtectionLevel({
      ...body,
      userId: claims.sub,
    });

    await this.service.upsert(validatedProtectionLevel);
    const protectionLevel: ProtectionLevel = await this.service.get({
      userId: claims.sub,
    });

    return ResponseBuilder.ok<UpsertProtectionLevelResult>(
      {
        data: new ProtectionLevelResponseEntity(protectionLevel, 'me'),
      },
      callback,
    );
  };
}
