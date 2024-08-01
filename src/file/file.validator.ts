import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import { fileSchema, preSignedUrlSchema } from './file.schema';
import type { ValidatedFile, ValidatedPreSignedUrl } from './file.types';

export const validateFile = async (data: {
  [key: string]: any;
}): Promise<ValidatedFile> => {
  try {
    return await fileSchema.validate(data);
  } catch (error: any) {
    throw new BadRequestResult(ErrorCode.BadRequest, error.message);
  }
};

export const validatePreSignedUrl = async (data: {
  [key: string]: any;
}): Promise<ValidatedPreSignedUrl> => {
  try {
    return await preSignedUrlSchema.validate(data);
  } catch (error: any) {
    throw new BadRequestResult(ErrorCode.BadRequest, error.message);
  }
};
