import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
  GenericResponse,
} from '../../shared/api.interfaces';
import { ResponseBuilder } from '../../shared/response-builder';
import type { DisputeRoundService } from './dispute-round.service';
import { validateDisputeRoundStatus } from './dispute-round.validator';

export class DisputeRoundController {
  public constructor(private readonly service: DisputeRoundService) {}

  public updateStatus: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    // const claims = event.requestContext.authorizer?.claims;

    const disputeRoundId = event.pathParameters?.disputeRoundId ?? '';

    const { status, lettersSent } = JSON.parse(event.body ?? '{}');

    const validatedDisputeRoundStatus = await validateDisputeRoundStatus({
      status,
      ...(lettersSent ? { lettersSent } : {}),
    });
    await this.service.updateStatus(validatedDisputeRoundStatus, {
      id: disputeRoundId,
    });

    return ResponseBuilder.ok<GenericResponse>(
      {
        data: {
          message: 'Status updated',
        },
      },
      callback,
    );
  };
}
