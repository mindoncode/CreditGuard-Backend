import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import { disputeAccountsArraySchema } from './dispute-account.schema';
import type { ValidatedDisputeAccountArray } from './dispute-account.types';

export const validateDisputeAccountsArray = async (
  data: {
    [key: string]: any;
  }[],
): Promise<ValidatedDisputeAccountArray> => {
  try {
    return await disputeAccountsArraySchema.validate(data);
  } catch (error: any) {
    throw new BadRequestResult(ErrorCode.BadRequest, error.message);
  }
};
