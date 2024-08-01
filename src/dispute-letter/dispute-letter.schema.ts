import { mixed, number, object, string } from 'yup';

export const disputeLetterRequestSchema = object({
  letterTone: string().default('Original'),
  bureau: string().nullable(),
});

export const disputeLetterSchema = object({
  uuid: string().trim().required(),
  disputeRoundId: number().required(),
  letterTone: string().trim().required(),
  bureau: string().trim().required(),
  letterSections: object().required().nullable(),
  letter: string().trim().required().nullable(),
  userId: string().trim().required(),
  meta: mixed().nullable(),
});
