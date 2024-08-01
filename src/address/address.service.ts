import type { AddressRepository } from './address.repository';
import type { Address, ValidatedAddress } from './address.types';

export class AddressService {
  public constructor(private readonly repo: AddressRepository) {}

  public async create(data: ValidatedAddress): Promise<Address> {
    return this.repo.create(data);
  }

  public async list(where: { userId: string }): Promise<Array<Address>> {
    return this.repo.list(where);
  }

  public async update(
    data: ValidatedAddress,
    where: { id: string; userId: string },
  ): Promise<Address> {
    await this.repo.update(data, where);
    return this.repo.get(where);
  }
}
