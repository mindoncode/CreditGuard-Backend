import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import {
  disputeLetterRequestSchema,
  disputeLetterSchema,
} from './dispute-letter.schema';
import type {
  ValidatedDisputeLetter,
  ValidatedDisputeLetterRequest,
} from './dispute-letter.types';

export const validateDisputeLetterRequest = async (data: {
  [key: string]: any;
}): Promise<ValidatedDisputeLetterRequest> => {
  try {
    return await disputeLetterRequestSchema.validate(data);
  } catch (error: any) {
    throw new BadRequestResult(ErrorCode.BadRequest, error.message);
  }
};

export const validateDisputeLetter = async (data: {
  [key: string]: any;
}): Promise<ValidatedDisputeLetter> => {
  try {
    return await disputeLetterSchema.validate(data);
  } catch (error: any) {
    throw new BadRequestResult(ErrorCode.BadRequest, error.message);
  }
};
