import { boolean, object, string } from 'yup';

const schema = object({
  street: string().trim().required(),
  city: string().trim().required(),
  state: string().trim().required(),
  country: string().trim().required(),
  zipCode: string().trim().required(),
  currentAddress: boolean().required(),
  userId: string().trim().required(),
});

export default schema;
