import * as moment from 'moment/moment';
import { array, boolean, number, object, string } from 'yup';

const schema = object({
  id: string().required(),
  firstName: string().trim().required(),
  middleName: string().trim().nullable().optional(),
  lastName: string().trim().required(),
  phone: string()
    .trim()
    .required()
    .matches(/^\+[1-9][0-9]{0,24}$/, {
      message: 'invalid phone number format',
    }),
  email: string().trim().email('invalid email').required('email missing'),
  ssn: string()
    .trim()
    .required()
    .matches(/^[0-9]{9}$/, {
      message: 'invalid SSN format',
    }),
  birthDate: string()
    .trim()
    .transform((value) => {
      if (value) {
        if (!value.match(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)) {
          throw new Error('invalid birth date formant');
        }
        const d = moment(value, 'YYYY-MM-DD');
        if (d.isValid()) {
          return d.format('YYYY-MM-DD');
        }
        throw new Error('invalid birth date');
      }
      return value;
    })
    .required(),
  gender: string()
    .trim()
    .required()
    .oneOf(['male', 'female', 'other', 'preferNotToSay'], 'invalid gender'),
  allowSmsAlerts: boolean()
    .required()
    .oneOf([true, false], 'invalid allowSmsAlerts'),
  allowMarketingEmails: boolean()
    .required()
    .oneOf([true, false], 'invalid allowMarketingEmails'),
  grossIncome: number().optional().nullable().min(0),
  bureauCredentials: array()
    .of(
      object({
        username: string().trim().required(),
        password: string().trim().required(),
        securityAnswer: string().trim().optional().nullable(),
        bureau: string().trim().required(),
      }),
    )
    .optional(),
});

export default schema;
