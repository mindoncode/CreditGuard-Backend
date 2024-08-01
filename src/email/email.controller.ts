import { SendEmailCommand, SESClient } from '@aws-sdk/client-ses';

import config from '../../config';
import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ResponseBuilder } from '../../shared/response-builder';

export class EmailController {
  public sendEmail: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const client = new SESClient({ region: config.env.REGION });
    const input = {
      Source: 'notifications@aiidpro.com',
      Destination: {
        ToAddresses: ['bilal192rb@gmail.com'],
      },
      Message: {
        Subject: {
          Data: 'Test Email',
        },
        Body: {
          Html: {
            Data: `<html><body><h1>Hello World!</h1><p>This is a test email sent using AWS SES.</p></body></html>`,
          },
          Text: {
            Data: 'Hello World! This is a test email sent using AWS SES.',
          },
        },
      },
    };
    const command = new SendEmailCommand(input);
    const response = await client.send(command);
    return ResponseBuilder.ok(response, callback);
  };
}
