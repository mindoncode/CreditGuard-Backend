import axios from 'axios';

import env from '../../config/env';
import { ErrorCode } from '../../shared/error-codes';
import { InternalServerErrorResult } from '../../shared/errors';
import type {
  IdentityIqMemberTokenResponse,
  IdentityIqPartnerTokenResponse,
} from './identityIq.types';

export class IdentityIqService {
  getHttpClient(token: string | null) {
    const httpConfig = {
      baseURL: env.IDIQ_ENROLLMENT_BASE_URL,
      headers: {
        'Content-type': 'application/json',
        ...(token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {}),
      },
    };
    return axios.create(httpConfig);
  }

  public async getPartnerToken(): Promise<IdentityIqPartnerTokenResponse> {
    console.log('[ getPartnerToken ] calling');

    const http = this.getHttpClient(null);

    try {
      const fetchResponse = await http.post('/v1/enrollment/partner-token', {
        partnerId: env.IDIQ_PARTNER_ID,
        partnerSecret: env.IDIQ_PARTNER_SECRET,
      });

      if (
        !fetchResponse.data ||
        !fetchResponse.data.accessToken ||
        !fetchResponse.data.expiresIn
      ) {
        console.error(
          '[ getPartnerToken ] Invalid response data:',
          fetchResponse.data,
        );
        throw new InternalServerErrorResult(
          ErrorCode.BadRequest,
          'Invalid partner token response.',
        );
      }

      const response = fetchResponse.data as IdentityIqPartnerTokenResponse;

      return {
        accessToken: response.accessToken,
        expiresIn: response.expiresIn,
      };
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        console.error(
          '[ getPartnerToken AxiosError ]',
          error.response?.data || error.message,
        );
        throw new InternalServerErrorResult(
          ErrorCode.Unknown,
          error.response?.data?.message || 'Error fetching partner token.',
        );
      } else {
        console.error('[ getPartnerToken Error ]', error);
        throw new InternalServerErrorResult(
          ErrorCode.Unknown,
          error.message || 'Unknown error occurred.',
        );
      }
    }
  }

  public async getMemberToken(data: {
    memberEmail: string;
  }): Promise<IdentityIqMemberTokenResponse> {
    try {
      const partnerToken = await this.getPartnerToken();

      const http = this.getHttpClient(partnerToken.accessToken);

      const fetchResponse = await http.post(
        '/v1/enrollment/partner-member-token',
        data,
      );

      if (
        !fetchResponse.data ||
        !fetchResponse.data.accessToken ||
        !fetchResponse.data.expiresIn
      ) {
        console.error(
          '[ getPartnerToken ] Invalid response data:',
          fetchResponse.data,
        );
        throw new InternalServerErrorResult(
          ErrorCode.BadRequest,
          'Invalid partner token response.',
        );
      }

      const response = fetchResponse.data as IdentityIqMemberTokenResponse;
      return {
        accessToken: response.accessToken,
        expiresIn: response.expiresIn,
      };
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        console.error(
          '[ getMemberToken AxiosError ]',
          error.response?.data || error.message,
        );
        throw new InternalServerErrorResult(
          ErrorCode.Unknown,
          error.response?.data?.message || 'Error fetching member token.',
        );
      } else {
        console.error('[ getMemberToken Error ]', error);
        throw new InternalServerErrorResult(
          ErrorCode.Unknown,
          error.message || 'Unknown error occurred.',
        );
      }
    }
  }

  public async createSubscriber(data: any): Promise<any> {
    return data;
  }

  public async suspendSubscription(data: {
    memberEmail: string;
  }): Promise<any> {
    const partnerToken = await this.getPartnerToken();

    const http = this.getHttpClient(partnerToken.accessToken);

    const fetchResponse = await http.post(
      '/v1/enrollment/partner-member-token',
      data,
    );
    const response = fetchResponse.data;

    return response.data;
  }
}
