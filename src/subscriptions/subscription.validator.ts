import { ErrorCode } from '../../shared/error-codes';
import { BadRequestResult } from '../../shared/errors';
import {
  checkoutSessionSchema,
  customerPortalSessionSchema,
} from './subscription.schema';
import type {
  ValidatedCheckoutSessionParams,
  ValidatedCustomerPortalSessionParams,
} from './subscription.types';

export const validateCustomerPortalSessionParams = async (data: {
  [key: string]: any;
}): Promise<ValidatedCustomerPortalSessionParams> => {
  try {
    return await customerPortalSessionSchema.validate(data);
  } catch (error: any) {
    throw new BadRequestResult(ErrorCode.BadRequest, error.message);
  }
};
export const validateCheckoutSessionParams = async (data: {
  [key: string]: any;
}): Promise<ValidatedCheckoutSessionParams> => {
  try {
    return await checkoutSessionSchema.validate(data);
  } catch (error: any) {
    throw new BadRequestResult(ErrorCode.BadRequest, error.message);
  }
};
