import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import { disputeRequestSchema } from './dispute.schema';
import type { ValidatedDisputeRequest } from './dispute.types';

export const validateDisputeRequest = async (data: {
  [key: string]: any;
}): Promise<ValidatedDisputeRequest> => {
  try {
    return await disputeRequestSchema.validate(data);
  } catch (error: any) {
    throw new BadRequestResult(ErrorCode.BadRequest, error.message);
  }
};
