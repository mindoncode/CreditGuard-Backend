import type { InferType } from 'yup';

import type { User } from '../user/user.types';
import type schema from './address.schema';

export type Address = {
  id: string;
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  currentAddress: boolean;
  user?: User;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
};

export type ValidatedAddress = InferType<typeof schema>;

export class AddressResponseEntity {
  id?: string;

  street: string;

  city: string;

  state: string;

  country: string;

  zipCode: string;

  currentAddress: boolean;

  user?: User;

  createdAt: Date;

  updatedAt: Date;

  constructor(address: Address, caller: string) {
    if (caller === 'address' || caller === 'me') {
      this.id = address.id;
    }
    this.street = address.street;
    this.city = address.city;
    this.state = address.state;
    this.country = address.country;
    this.zipCode = address.zipCode;
    this.currentAddress = address.currentAddress;
    this.createdAt = address.createdAt;
    this.updatedAt = address.updatedAt;
  }
}

export type CreateAddressResult = {
  data: AddressResponseEntity;
};
export type GetAddressResult = {
  data: AddressResponseEntity;
};
export type ListAddressResult = {
  data: Array<AddressResponseEntity>;
};
export type UpdateAddressResult = {
  data: AddressResponseEntity;
};
export type DestroyAddressResult = {
  data: null;
};
