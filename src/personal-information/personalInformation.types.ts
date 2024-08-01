import type { InferType } from 'yup';

import type { Report } from '../report/report.types';
import { ReportResponseEntity } from '../report/report.types';
import type schema from './personalInformation.schema';

export type PersonalInformation = {
  id: number;
  name: string | null;
  knownAs: string | null;
  former: string | null;
  dateOfBirth: string | null;
  currentAddresses: string[] | null;
  previousAddresses: string[] | null;
  employers: string[] | null;
  bureau: string;
  report?: Report;
};

export type ValidatedPersonalInformation = InferType<typeof schema>;

export class PersonalInformationResponseEntity {
  id?: number;

  name: string | null;

  knownAs: string | null;

  former: string | null;

  dateOfBirth: string | null;

  currentAddresses: string[] | null;

  previousAddresses: string[] | null;

  employers: string[] | null;

  bureau: string;

  report?: ReportResponseEntity;

  constructor(personalInformation: PersonalInformation, caller: string) {
    if (caller === 'personalInformation') {
      this.id = personalInformation.id;
    }
    this.name = personalInformation.name;
    this.knownAs = personalInformation.knownAs;
    this.former = personalInformation.former;
    this.dateOfBirth = personalInformation.dateOfBirth;
    this.currentAddresses = personalInformation.currentAddresses;
    this.previousAddresses = personalInformation.previousAddresses;
    this.employers = personalInformation.employers;
    this.bureau = personalInformation.bureau;
    if (personalInformation.report) {
      this.report = new ReportResponseEntity(
        personalInformation.report,
        caller,
      );
    }
  }
}

export type CreatePersonalInformationResult = {
  data: PersonalInformationResponseEntity;
};

export type GetPersonalInformationResult = {
  data: PersonalInformationResponseEntity[];
};
