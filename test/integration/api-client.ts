import * as rp from 'request-promise-native';

export class ApiClient {
  private readonly options: rp.RequestPromiseOptions;

  public constructor() {
    this.options = {
      baseUrl: 'https://ggdm2ftk6j.execute-api.us-east-1.amazonaws.com/dev', // TODO: resolve from env variable
      method: 'GET',
      resolveWithFullResponse: true,
    };
  }

  public getHealthCheck(): rp.RequestPromise {
    return rp('/health', this.options);
  }
}
