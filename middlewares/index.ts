import * as errorHandling from './error-handling';
import * as jws from './jws';
import sequelize from './sequelize';

export const sequelizeMiddleware = sequelize;
export const onErrorMiddleware = errorHandling.onError;
export const decodeJWSMiddleware = jws.decode;
