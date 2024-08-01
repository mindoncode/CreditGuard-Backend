import type { InferType } from 'yup';

import type schema from './protectionLevel.schema';

export type ProtectionLevel = {
  id: string;
  familyMembers: string;
  goals: Array<string>;
  identityMonitoring: Array<string>;
  fraudProtection: Array<string>;
  malwareAndVpn: Array<string>;
  actionPlan: Array<string>;
  emails: Array<string>;
  phoneNumbers: Array<string>;
  medicalIds: Array<string>;
  bankAccounts: Array<string>;
  drivingLicences: Array<string>;
  passports: Array<string>;
  family: Array<{
    firstName: string;
    middleName: string | undefined;
    lastName: string;
    ssn: string;
    dateOfBirth: string;
  }>;
  createdAt: Date;
  updatedAt: Date;
};

export type ValidatedProtectionLevel = InferType<typeof schema>;

export class ProtectionLevelResponseEntity {
  id: string | undefined;

  familyMembers: string;

  goals: Array<string>;

  identityMonitoring: Array<string>;

  fraudProtection: Array<string>;

  malwareAndVpn: Array<string>;

  actionPlan: Array<string>;

  emails: Array<string>;

  phoneNumbers: Array<string>;

  medicalIds: Array<string>;

  bankAccounts: Array<string>;

  drivingLicences: Array<string>;

  passports: Array<string>;

  family: Array<{
    firstName: string;
    middleName: string | undefined;
    lastName: string;
    ssn: string;
    dateOfBirth: string;
  }>;

  createdAt: Date;

  updatedAt: Date;

  constructor(protectionLevel: ProtectionLevel, _caller: string) {
    this.id = protectionLevel.id;
    this.familyMembers = protectionLevel.familyMembers;
    this.goals = protectionLevel.goals;
    this.identityMonitoring = protectionLevel.identityMonitoring;
    this.fraudProtection = protectionLevel.fraudProtection;
    this.malwareAndVpn = protectionLevel.malwareAndVpn;
    this.actionPlan = protectionLevel.actionPlan;
    this.emails = protectionLevel.emails;
    this.phoneNumbers = protectionLevel.phoneNumbers;
    this.medicalIds = protectionLevel.medicalIds;
    this.bankAccounts = protectionLevel.bankAccounts;
    this.drivingLicences = protectionLevel.drivingLicences;
    this.passports = protectionLevel.passports;
    this.family = protectionLevel.family;
    this.createdAt = protectionLevel.createdAt;
    this.updatedAt = protectionLevel.updatedAt;
  }
}

export type GetProtectionLevelResult = {
  data: ProtectionLevelResponseEntity;
};
export type UpsertProtectionLevelResult = {
  data: ProtectionLevelResponseEntity;
};
