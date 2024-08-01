import { number, object, string } from 'yup';

const schema = object({
  score: number().nullable(),
  minScore: number().nullable(),
  maxScore: number().nullable(),
  difference: number().nullable(),
  lenderRank: string().trim().nullable(),
  riskFactor: string().trim().nullable(),
  bureau: string().trim().required(),
  reportId: string().trim().required(),
});

export default schema;
