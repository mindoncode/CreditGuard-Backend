import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import schema from './report.schema';
import type { ValidatedReport } from './report.types';

export const validateReport = async (data: {
  [key: string]: any;
}): Promise<ValidatedReport> => {
  try {
    return await schema.validate(data);
  } catch (error: any) {
    throw new BadRequestResult(ErrorCode.BadRequest, error.message);
  }
};
