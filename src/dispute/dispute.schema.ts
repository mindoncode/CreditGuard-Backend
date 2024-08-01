import { array, boolean, object, string } from 'yup';

export const disputeRequestSchema = array().of(
  object({
    title: string().required(),
    isCustom: boolean().required(),
    actApplied: array().of(string().trim()).required(),
    filesAttached: array().of(string().trim()).required(),
    description: string().trim().required(),
    meta: object().required(),
    accounts: array()
      .of(
        object({
          creditorId: string().trim().required(),
          number: string().trim().required(),
          bureau: string().trim().required(),
        }),
      )
      .nonNullable()
      .required(),
  }),
);

export const disputeSchema = object({
  userId: string().trim().required(),
});
