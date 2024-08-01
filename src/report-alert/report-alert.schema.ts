import { object, string } from 'yup';

const schema = object({
  bureau: string().trim().required(),
  alertType: string().trim().required(),
  action: string().trim().required(),
  message: string().trim().required(),
  meta: object().required(),
  reportId: string().trim().required(),
});

export default schema;
