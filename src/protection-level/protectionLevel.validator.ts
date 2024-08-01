import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import schema from './protectionLevel.schema';
import type { ValidatedProtectionLevel } from './protectionLevel.types';

export const validateProtectionLevel = async (data: {
  [key: string]: any;
}): Promise<ValidatedProtectionLevel> => {
  try {
    return await schema.validate(data);
  } catch (error: any) {
    throw new BadRequestResult(ErrorCode.BadRequest, error.message);
  }
};
