import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ResponseBuilder } from '../../shared/response-builder';
import type { GetHealthCheckResult } from './health.interfaces';

export class HealthController {
  public healthCheck: ApiHandler = (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): void => {
    const result: GetHealthCheckResult = {
      requestId: Date.now().toString(),
      success: true,
    };

    ResponseBuilder.ok<GetHealthCheckResult>(result, callback);
  };
}
