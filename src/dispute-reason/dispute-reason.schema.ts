import { array, boolean, object, string } from 'yup';

export const disputeReasonSchema = object({
  title: string().required(),
  isCustom: boolean().required(),
  actApplied: array().of(string().trim().required()).required(),
  filesAttached: array().of(string().trim()).required(),
  description: string().trim().required(),
  meta: object().nullable(),
  disputeId: string().trim().required(),
});

export const disputeReasonsArraySchema = array().of(disputeReasonSchema);
