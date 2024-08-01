import { object, string } from 'yup';

const fileSchema = object({
  name: string().trim().required(),
  type: string().trim().required(),
  key: string().trim().required(),
  meta: object().optional().nullable(),
  userId: string().trim().required(),
});

const preSignedUrlSchema = object({
  key: string().trim().required(),
  contentType: string().trim().required(),
});

export { fileSchema, preSignedUrlSchema };
