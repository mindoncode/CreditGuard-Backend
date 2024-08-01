import { object, string } from 'yup';

const schema = object({
  name: string().trim().nullable(),
  address: string().trim().nullable(),
  phone: string().trim().nullable(),
  reportId: string().trim().required(),
});

export default schema;
