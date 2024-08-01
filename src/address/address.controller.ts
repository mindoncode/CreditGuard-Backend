import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
} from '../../shared/api.interfaces';
import { ResponseBuilder } from '../../shared/response-builder';
import type { AddressService } from './address.service';
import type {
  Address,
  CreateAddressResult,
  ListAddressResult,
  UpdateAddressResult,
} from './address.types';
import { AddressResponseEntity } from './address.types';
import { validateAddress } from './address.validator';

export class AddressController {
  public constructor(private readonly service: AddressService) {}

  public create: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;
    const body = JSON.parse(event.body ?? '{}');

    const validatedAddress = await validateAddress({
      ...body,
      userId: claims.sub,
    });

    const address: Address = await this.service.create(validatedAddress);
    if (!address) {
      throw new Error('Failed to create address');
    }

    return ResponseBuilder.created<CreateAddressResult>(
      {
        data: new AddressResponseEntity(address, 'me'),
      },
      callback,
    );
  };

  public list: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    const addresses: Array<Address> = await this.service.list({
      userId: claims.sub,
    });

    return ResponseBuilder.ok<ListAddressResult>(
      {
        data: addresses.map(
          (address: Address) => new AddressResponseEntity(address, 'me'),
        ),
      },
      callback,
    );
  };

  public update: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;
    const body = JSON.parse(event.body ?? '{}');
    const addressId = event.pathParameters?.id ?? '';

    const validatedAddress = await validateAddress({
      ...body,
      userId: claims.sub,
    });

    const updatedAddress: Address = await this.service.update(
      validatedAddress,
      {
        id: addressId,
        userId: claims.sub,
      },
    );

    return ResponseBuilder.ok<UpdateAddressResult>(
      {
        data: new AddressResponseEntity(updatedAddress, 'me'),
      },
      callback,
    );
  };
}
