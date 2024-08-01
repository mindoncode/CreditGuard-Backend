import {
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import type { Readable } from 'stream';

import env from '../config/env';
import { streamToString } from './utilities';

export class S3Service {
  private lazyS3Client: S3Client | undefined = undefined;

  private getS3Client = (): S3Client => {
    // sort of Singleton pattern
    if (!this.lazyS3Client) {
      this.lazyS3Client = new S3Client({ region: env.REGION });
    }
    return this.lazyS3Client;
  };

  async getObjectContent(
    bucketName: string,
    objectKey: string,
  ): Promise<string> {
    const command = new GetObjectCommand({
      Bucket: bucketName,
      Key: objectKey,
    });

    try {
      const { Body } = await this.getS3Client().send(command);
      if (Body) {
        // Assuming the S3 object Body is a readable stream
        return await streamToString(Body as Readable);
      }
      return '{}';
    } catch (error: any) {
      console.log('[ S3 Path ]', bucketName, objectKey);
      console.error('[ getObjectContent ]', error.message);
      throw error;
    }
  }

  getS3PutObjectSignedUrl = (params: {
    key: string;
    contentType: string;
    expiresIn: number; // seconds
  }): Promise<string> => {
    const command = new PutObjectCommand({
      Bucket: env.STORAGE_BUCKET,
      Key: params.key,
      ContentType: params.contentType,
    });
    return getSignedUrl(this.getS3Client(), command, {
      expiresIn: params.expiresIn,
    });
  };

  getS3GetObjectSignedUrl = (params: {
    key: string;
    expiresIn: number; // seconds
  }): Promise<string> => {
    const command = new GetObjectCommand({
      Bucket: env.STORAGE_BUCKET,
      Key: params.key,
    });
    return getSignedUrl(this.getS3Client(), command, {
      expiresIn: params.expiresIn,
    });
  };
}
