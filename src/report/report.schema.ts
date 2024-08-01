import { object, string } from 'yup';

const schema = object({
  name: string().trim().optional().nullable(),
  reference: string().trim().optional().nullable(),
  date: string().trim().optional().nullable(),
  s3Key: string().trim().optional().nullable(),
  userId: string().trim().required(),
  provider: string().trim().required(),
});

export default schema;
