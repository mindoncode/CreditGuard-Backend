import { expect } from 'chai';

import { HttpStatusCode } from '../../shared/http-status-codes';
import { callSuccess } from '../../test';
import type { ApiResponseParsed } from '../../test/test.interfaces';
import { HealthController } from './health.controller';
import type { GetHealthCheckResult } from './health.interfaces';

describe('Health', () => {
  let controller: HealthController;

  beforeEach(() => {
    controller = new HealthController();
  });

  describe('getHealthCheck', () => {
    it('should return HTTP 200 OK', async () => {
      const response: ApiResponseParsed<GetHealthCheckResult> =
        await callSuccess<GetHealthCheckResult>(controller.healthCheck);
      expect(response.statusCode).to.equal(HttpStatusCode.Ok);
    });

    it('should return success', async () => {
      const response: ApiResponseParsed<GetHealthCheckResult> =
        await callSuccess<GetHealthCheckResult>(controller.healthCheck);
      expect(response.parsedBody.success).to.equal(true);
    });
  });
});
