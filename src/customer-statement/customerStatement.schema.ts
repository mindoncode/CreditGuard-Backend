import { object, string } from 'yup';

const schema = object({
  statement: string().trim().nullable(),
  bureau: string().trim().required(),
  reportId: string().trim().required(),
});

export default schema;
