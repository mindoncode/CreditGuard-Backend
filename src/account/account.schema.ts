import { array, number, object, string } from 'yup';

const schema = object({
  creditor: string().trim().nullable(),
  creditorId: string().trim().nullable(),
  number: string().trim().nullable(),
  type: string().trim().nullable(),
  typeDetail: string().trim().nullable(),
  bureauCode: string().trim().nullable(),
  status: string().trim().nullable(),
  monthlyPayment: number().nullable(),
  balance: number().nullable(),
  termMonths: number().nullable(),
  highCredit: number().nullable(),
  creditLimit: number().nullable(),
  pastDue: number().nullable(),
  paymentStatus: string().trim().required(),
  dateOpened: string().trim().nullable(),
  lastReported: string().trim().nullable(),
  lastActive: string().trim().nullable(),
  lastPayment: string().trim().nullable(),
  comments: string().trim().nullable(),
  paymentHistory: array().of(object()).nullable(),
  remarks: string().trim().nullable(),
  bureau: string().trim().required(),
  reportId: string().trim().required(),
});

export default schema;
