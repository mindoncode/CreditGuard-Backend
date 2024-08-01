// Many simple inherited classes.
// eslint-disable-next-line max-classes-per-file
export abstract class ErrorResult extends Error {
  public constructor(
    public code: string,
    public description: string,
  ) {
    super(description);
  }
}

export class BadRequestResult extends ErrorResult {}
export class ConfigurationErrorResult extends ErrorResult {}
export class ConflictResult extends ErrorResult {}
export class ForbiddenResult extends ErrorResult {}
export class InternalServerErrorResult extends ErrorResult {}
export class NotFoundResult extends ErrorResult {}
