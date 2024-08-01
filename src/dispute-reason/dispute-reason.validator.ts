import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import { disputeReasonsArraySchema } from './dispute-reason.schema';
import type { ValidatedDisputeReasonsArray } from './dispute-reason.types';

export const validateDisputeReasonsArray = async (
  data: {
    [key: string]: any;
  }[],
): Promise<ValidatedDisputeReasonsArray> => {
  try {
    return await disputeReasonsArraySchema.validate(data);
  } catch (error: any) {
    throw new BadRequestResult(ErrorCode.BadRequest, error.message);
  }
};
