import { array, number, object, string } from 'yup';

export const disputeRoundSchema = object({
  round: number().required(),
  disputeId: string().trim().required(),
});

export const disputeRoundStatusSchema = object({
  status: string().trim().required(),
  lettersSent: array().of(
    object({
      disputeLetterFile: string().trim().required(),
      disputeLetterId: number().required(),
    }),
  ),
});
