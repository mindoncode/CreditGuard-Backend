import axios from 'axios';

import env from '../config/env';

export class BitdefenderService {
  verifyEvent(apiKey: string): boolean {
    console.log('[ BITDEFENDER SERVICE ] verifyEvent', apiKey);
    return true;
  }

  async createSubscriber(data: {
    email: string;
    external_subscriber_id: string;
  }): Promise<{ enrol_url: string; subscriber_id: string }> {
    console.log('[ BITDEFENDER SERVICE ] createCustomer', data);
    const response = await axios.post(
      `${env.BITDEFENDER_BASE_URL}/subscribers`,
      data,
      {
        headers: {
          Authorization: env.BITDEFENDER_API_KEY,
        },
      },
    );
    return response.data;
  }

  async assignSubscription(bitdefenderId: string): Promise<any> {
    console.log('[ BITDEFENDER SERVICE ] assignSubscription', bitdefenderId);

    const response = await axios.post(
      `${env.BITDEFENDER_BASE_URL}/subscribers/${bitdefenderId}/subscriptions`,
      { product_id: env.BITDEFENDER_PRODUCT_ID },
      {
        headers: {
          Authorization: env.BITDEFENDER_API_KEY,
        },
      },
    );

    return response.data;
  }

  async suspendSubscription(
    bitdefenderId: string,
    suspended: boolean,
  ): Promise<any> {
    console.log(
      '[ BITDEFENDER SERVICE ] suspendSubscription',
      bitdefenderId,
      suspended,
    );

    const response = await axios.patch(
      `${env.BITDEFENDER_BASE_URL}/subscribers/${bitdefenderId}/subscriptions`,
      { suspended },
      {
        headers: {
          Authorization: env.BITDEFENDER_API_KEY,
        },
      },
    );

    return response.data;
  }

  async deleteSubscription(bitdefenderId: string): Promise<void> {
    console.log('[ BITDEFENDER SERVICE ] deleteSubscription', bitdefenderId);

    await axios.delete(
      `${env.BITDEFENDER_BASE_URL}/subscribers/${bitdefenderId}/subscriptions`,
      {
        headers: {
          Authorization: env.BITDEFENDER_API_KEY,
        },
      },
    );
  }

  async getEnrollmentUrl(bitdefenderId: string): Promise<any> {
    console.log('[ BITDEFENDER SERVICE ] getEnrollmentUrl', bitdefenderId);

    const response = await axios.post(
      `${env.BITDEFENDER_BASE_URL}/subscribers/${bitdefenderId}/enrolUrl`,
      { send_invite: true },
      {
        headers: {
          Authorization: env.BITDEFENDER_API_KEY,
        },
      },
    );

    return response.data;
  }
}
