import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import schema from './address.schema';
import type { ValidatedAddress } from './address.types';

export const validateAddress = async (data: {
  [key: string]: any;
}): Promise<ValidatedAddress> => {
  try {
    return await schema.validate(data);
  } catch (error: any) {
    throw new BadRequestResult(ErrorCode.BadRequest, error.message);
  }
};
