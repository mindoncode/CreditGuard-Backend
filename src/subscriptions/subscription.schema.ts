import { boolean, object, string } from 'yup';

import { getUrlRegex } from '../../shared/utilities';

export const customerPortalSessionSchema = object({
  returnUrl: string()
    .trim()
    .matches(getUrlRegex(), 'invalid return url format')
    .required('return url missing'),
});
export const checkoutSessionSchema = object({
  priceId: string().required('priceId missing'),
  needsTrial: boolean(),
  successUrl: string()
    .trim()
    .matches(getUrlRegex(), 'invalid success url format')
    .required('success url missing'),
  cancelUrl: string()
    .trim()
    .matches(getUrlRegex(), 'invalid cancel url format')
    .required('cancel url missing'),
});
