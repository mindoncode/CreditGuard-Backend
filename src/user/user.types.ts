import type { InferType } from 'yup';

import type schema from './user.schema';

export type User = {
  id: string;
  firstName: string;
  middleName: string | null;
  lastName: string;
  phone: string;
  email: string;
  ssn: string;
  birthDate: Date;
  gender: string;
  allowSmsAlerts: boolean;
  allowMarketingEmails: boolean;
  grossIncome: number | null;
  stripeId: string | null;
  bitdefenderId: string | null;
  bitdefenderStatus: string;
  bitdefenderSubscriptionStatus: string;
  identityIqStatus: string;
  identityIqSubscriptionStatus: string;
  bureauCredentials: {
    username: string;
    password: string;
    securityAnswer?: string | null;
    bureau: string;
  }[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
};

export type ValidatedUser = InferType<typeof schema>;

export class UserResponseEntity {
  id?: string | undefined;

  firstName: string;

  middleName: string | null;

  lastName: string;

  phone: string;

  email: string;

  ssn: string;

  birthDate: Date;

  gender: string;

  allowSmsAlerts: boolean;

  allowMarketingEmails: boolean;

  bitdefenderStatus: string;

  bitdefenderSubscriptionStatus: string;

  identityIqStatus: string;

  identityIqSubscriptionStatus: string;

  grossIncome: number | null;

  bureauCredentials: {
    username: string;
    password: string;
    securityAnswer?: string | null;
    bureau: string;
  }[];

  createdAt: Date;

  updatedAt: Date;

  constructor(user: User, caller: string) {
    if (caller === 'user') {
      this.id = user.id;
    }
    this.firstName = user.firstName;
    this.middleName = user.middleName;
    this.lastName = user.lastName;
    this.phone = user.phone;
    this.email = user.email;
    this.ssn = user.ssn;
    this.birthDate = user.birthDate;
    this.gender = user.gender;
    this.allowSmsAlerts = user.allowSmsAlerts; // TODO: revoke
    this.allowMarketingEmails = user.allowMarketingEmails;
    this.bitdefenderStatus = user.bitdefenderStatus;
    this.bitdefenderSubscriptionStatus = user.bitdefenderSubscriptionStatus;
    this.identityIqStatus = user.identityIqStatus;
    this.identityIqSubscriptionStatus = user.identityIqSubscriptionStatus;
    this.grossIncome = user.grossIncome;
    this.bureauCredentials = user.bureauCredentials;
    this.createdAt = user.createdAt;
    this.updatedAt = user.updatedAt;
  }
}

export type CreateUserResult = {
  data: UserResponseEntity;
};
export type GetUserResult = {
  data: UserResponseEntity;
};
export type UpdateUserResult = {
  data: UserResponseEntity;
};
export type DestroyUserResult = {
  data: null;
};
