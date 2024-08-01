import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import {
  disputeRoundSchema,
  disputeRoundStatusSchema,
} from './dispute-round.schema';
import type {
  ValidatedDisputeRound,
  ValidatedDisputeRoundStatus,
} from './dispute-round.types';

export const validateDisputeRound = async (data: {
  [key: string]: any;
}): Promise<ValidatedDisputeRound> => {
  try {
    return await disputeRoundSchema.validate(data);
  } catch (error: any) {
    throw new BadRequestResult(ErrorCode.BadRequest, error.message);
  }
};

export const validateDisputeRoundStatus = async (data: {
  [key: string]: any;
}): Promise<ValidatedDisputeRoundStatus> => {
  try {
    return await disputeRoundStatusSchema.validate(data);
  } catch (error: any) {
    throw new BadRequestResult(ErrorCode.BadRequest, error.message);
  }
};
