import type {
  ApiCallback,
  ApiContext,
  ApiEvent,
  ApiHandler,
  GenericResponse,
} from '../../shared/api.interfaces';
import { ResponseBuilder } from '../../shared/response-builder';
import type { S3Service } from '../../shared/s3.service';
import type { FileService } from './file.service';
import type { File, ListFilesResult, S3SignedUrlResult } from './file.types';
import { FileResponseEntity } from './file.types';
import { validateFile, validatePreSignedUrl } from './file.validator';

export class FileController {
  public constructor(
    private readonly s3Service: S3Service,
    private readonly fileService: FileService,
  ) {}

  public createMine: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;
    const { name, type, key, meta } = JSON.parse(event.body ?? '{}');

    const validatedFile = await validateFile({
      name,
      type,
      key,
      meta,
      userId: claims.sub,
    });
    await this.fileService.create(validatedFile);

    return ResponseBuilder.ok<GenericResponse>(
      {
        data: {
          message: 'File created.',
        },
      },
      callback,
    );
  };

  public listMine: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;

    const files: File[] = await this.fileService.list({ userId: claims.sub });

    return ResponseBuilder.ok<ListFilesResult>(
      {
        data: files.map((file: File) => new FileResponseEntity(file, 'me')),
      },
      callback,
    );
  };

  public deleteMine: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;
    const fileId = event.pathParameters?.id ?? '';
    await this.fileService.delete({ userId: claims.sub, id: fileId });

    return ResponseBuilder.ok<GenericResponse>(
      {
        data: {
          message: 'File deleted.',
        },
      },
      callback,
    );
  };

  public getMyS3PutObjectSignedUrl: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const claims = event.requestContext.authorizer?.claims;
    const body = JSON.parse(event.body ?? '{}');

    const { key, contentType } = await validatePreSignedUrl({
      key: body.key,
      contentType: body.key,
    });

    const customKey = `user-data/${claims.sub}/files/${Date.now()}-${key}`;

    const signedUrl = await this.s3Service.getS3PutObjectSignedUrl({
      key: customKey,
      contentType,
      expiresIn: 60,
    });

    if (!signedUrl) {
      throw new Error('Failed to create signed url');
    }

    return ResponseBuilder.ok<S3SignedUrlResult>(
      {
        data: {
          key: customKey,
          url: signedUrl,
        },
      },
      callback,
    );
  };

  public getS3GetObjectSignedUrl: ApiHandler = async (
    event: ApiEvent,
    context: ApiContext,
    callback: ApiCallback,
  ): Promise<void> => {
    const { key } = JSON.parse(event.body ?? '{}');
    const url = await this.s3Service.getS3GetObjectSignedUrl({
      key,
      expiresIn: 3600,
    });

    return ResponseBuilder.ok<S3SignedUrlResult>(
      {
        data: {
          key,
          url,
        },
      },
      callback,
    );
  };
}
