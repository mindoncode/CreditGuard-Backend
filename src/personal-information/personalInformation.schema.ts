import { array, object, string } from 'yup';

const schema = object({
  name: string().trim().nullable(),
  knownAs: string().trim().nullable(),
  former: string().trim().nullable(),
  dateOfBirth: string().trim().nullable(),
  currentAddresses: array().of(string()).nullable(),
  previousAddresses: array().of(string()).nullable(),
  employers: array().of(string()).nullable(),
  bureau: string().trim().required(),
  reportId: string().trim().required(),
});

export default schema;
