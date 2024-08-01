import { object, string } from 'yup';

const schema = object({
  creditor: string().trim().nullable(),
  type: string().trim().nullable(),
  date: string().trim().nullable(),
  bureau: string().trim().nullable(),
  reportId: string().trim().required(),
});

export default schema;
