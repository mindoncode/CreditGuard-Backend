import type { FileRepository } from './file.repository';
import type { File, ValidatedFile } from './file.types';

export class FileService {
  public constructor(private readonly fileRepository: FileRepository) {}

  public async create(data: ValidatedFile): Promise<File> {
    return this.fileRepository.create(data);
  }

  public async list(where: { [key: string]: any }): Promise<File[]> {
    return this.fileRepository.list(where);
  }

  public async delete(where: { id: string; userId: string }): Promise<File> {
    return this.fileRepository.delete(where);
  }
}
