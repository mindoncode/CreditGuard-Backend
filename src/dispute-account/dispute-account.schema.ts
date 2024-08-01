import { array, object, string } from 'yup';

export const disputeAccountSchema = object({
  creditorId: string().required(),
  number: string().required(),
  bureau: string().required(),
  status: string(),
  disputeReasonId: string().trim().required(),
});

export const disputeAccountsArraySchema = array().of(disputeAccountSchema);
