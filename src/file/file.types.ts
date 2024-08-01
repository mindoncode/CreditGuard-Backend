import type { InferType } from 'yup';

import type { User } from '../user/user.types';
import { UserResponseEntity } from '../user/user.types';
import type { fileSchema, preSignedUrlSchema } from './file.schema';

export type File = {
  id: number;
  name: string;
  type: string;
  key: string;
  meta?: object | null;
  user?: User;
  createdAt: Date;
};

export type ValidatedFile = InferType<typeof fileSchema>;
export type ValidatedPreSignedUrl = InferType<typeof preSignedUrlSchema>;

export class FileResponseEntity {
  id?: number;

  name: string;

  type: string;

  key: string;

  meta?: object | null;

  user?: UserResponseEntity;

  createdAt: Date;

  constructor(file: File, caller: string) {
    if (caller === 'file' || caller === 'me') {
      this.id = file.id;
    }
    this.name = file.name;
    this.type = file.type;
    this.key = file.key;
    this.meta = file.meta;
    this.createdAt = file.createdAt;
    if (file.user) {
      this.user = new UserResponseEntity(file.user, caller);
    }
  }
}

export type CreateFileResult = {
  data: FileResponseEntity;
};

export type ListFilesResult = {
  data: FileResponseEntity[];
};

export type S3SignedUrlResult = {
  data: {
    key: string;
    url: string;
  };
};
