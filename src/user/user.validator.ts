import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import schema from './user.schema';
import type { ValidatedUser } from './user.types';

export const validateUser = async (data: {
  [key: string]: any;
}): Promise<ValidatedUser> => {
  try {
    return await schema.validate(data);
  } catch (error: any) {
    throw new BadRequestResult(ErrorCode.BadRequest, error.message);
  }
};
