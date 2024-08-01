import type { PreSignUpTriggerHandler } from 'aws-lambda';

export class CognitoController {
  // public constructor() {}

  public preSignUpTrigger: PreSignUpTriggerHandler = async (
    event,
    context,
    callback,
  ): Promise<void> => {
    const tempEvent = { ...event };
    try {
      // Confirm the user
      tempEvent.response.autoConfirmUser = true;

      // Return to Amazon Cognito
      callback(null, tempEvent);
    } catch (error: any) {
      callback(error, null);
    }
  };
}
