import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ResponseBuilder } from '../../shared/response-builder';
import type { DisputeService } from './dispute.service';
import type {
  CreateDisputeResult,
  Dispute,
  GetDisputeResult,
  ListDisputeResult,
} from './dispute.types';
import { DisputeResponseEntity } from './dispute.types';
import { validateDisputeRequest } from './dispute.validator';

export class DisputeController {
  public constructor(private readonly service: DisputeService) {}

  public create: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    const body = JSON.parse(event.body ?? '{}');

    const validatedDispute = await validateDisputeRequest(body);

    const dispute: Dispute = await this.service.create(
      {
        userId: claims.sub,
      },
      validatedDispute,
    );

    if (!dispute) {
      throw new Error('Failed to create dispute');
    }

    return ResponseBuilder.ok<CreateDisputeResult>(
      {
        data: new DisputeResponseEntity(dispute, 'me'),
      },
      callback,
    );
  };

  public get: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;
    const disputeId = event.pathParameters?.id ?? '';

    const dispute: Dispute = await this.service.get({
      userId: claims.sub,
      id: disputeId,
    });

    return ResponseBuilder.ok<GetDisputeResult>(
      {
        data: new DisputeResponseEntity(dispute, 'me'),
      },
      callback,
    );
  };

  public listMine: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    const disputes: Dispute[] = await this.service.list({ userId: claims.sub });

    return ResponseBuilder.ok<ListDisputeResult>(
      {
        data: disputes?.map(
          (dispute: Dispute) => new DisputeResponseEntity(dispute, 'me'),
        ),
      },
      callback,
    );
  };
}
