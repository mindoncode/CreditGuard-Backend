import env from '../../config/env';
import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import type { UserService } from '../user/user.service';

export class BitdefenderWebhooksController {
  public constructor(private readonly userService: UserService) {}

  public webhook: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const uuidFromJWS = event.jwsData?.uuid;

    if (uuidFromJWS !== env.BITDEFENDER_JWS_UUID) {
      callback(null, {
        statusCode: 400,
        body: 'Missing signature',
      });
      return;
    }

    const body = JSON.parse(event.body ?? '{}');
    console.log('[ BODY ]', body);

    const { topic, data } = body;

    switch (topic) {
      case 'subscriber-created':
        await this.userService.update(
          { bitdefenderId: data.subscriber_id, bitdefenderStatus: 'created' },
          { id: data.external_subscriber_id },
        );
        break;
      case 'subscriber-confirmed':
        await this.userService.update(
          { bitdefenderStatus: 'confirmed' },
          { id: data.external_subscriber_id },
        );
        break;
      case 'task-completed':
      case 'device-created':
      case 'device-changed':
      case 'device-removed':
      case 'threats-detected':
        console.log('[ NOT IMPLEMENTED ]', topic);
        break;
      default:
        console.log('[ UNKNOWN ]', topic);
        break;
    }

    callback(null, {
      statusCode: 200,
      body: JSON.stringify({
        message: 'Success',
      }),
    });
  };
}
