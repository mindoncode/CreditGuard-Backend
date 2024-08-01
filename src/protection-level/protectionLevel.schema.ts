import { array, object, string } from 'yup';

const schema = object({
  familyMembers: string().trim().required('family members missing'),
  goals: array().of(string()).required('goals missing'),
  identityMonitoring: array()
    .of(string())
    .required('identityMonitoring missing'),
  fraudProtection: array().of(string()).required('fraudProtection missing'),
  malwareAndVpn: array().of(string()).required('malwareAndVpn missing'),
  actionPlan: array().of(string()).required('actionPlan missing'),
  emails: array().of(string()).required('emails missing'),
  phoneNumbers: array().of(string()).required('phoneNumbers missing'),
  medicalIds: array().of(string()).required('medicalIds missing'),
  bankAccounts: array().of(string()).required('bankAccounts missing'),
  drivingLicences: array().of(string()).required('drivingLicences missing'),
  passports: array().of(string()).required('passports missing'),
  family: array()
    .of(
      object().shape({
        firstName: string().trim().required('family firstName missing'),
        middleName: string().trim(),
        lastName: string().trim().required('family lastName missing'),
        ssn: string()
          .trim()
          .required()
          .matches(/^[0-9]{9}$/, {
            message: 'invalid SSN format',
          }),
        dateOfBirth: string().trim().required('family dateOfBirth missing'),
      }),
    )
    .required('family missing'),
  userId: string().trim().required('missing userId'),
});

export default schema;
