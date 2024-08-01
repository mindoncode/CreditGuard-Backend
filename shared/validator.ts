import type { ApiEvent, PaginationKeys } from './api.interfaces';

export const validatePaginationParams = (
  event: ApiEvent,
): Omit<PaginationKeys, 'count'> => {
  let offset: number = 0;
  let limit: number = 10;
  let orderBy: 'createdAt' | 'updatedAt' = 'createdAt';
  let order: 'ASC' | 'DESC' = 'ASC';

  const queryParams = event.queryStringParameters ?? {};

  if (Number(queryParams.offset) >= 0) {
    offset = Number(queryParams.offset) ?? offset;
  }
  if (Number(queryParams.limit)) {
    limit = Number(queryParams.limit) ?? limit;
  }
  const tempOrderBy = queryParams.orderBy?.toLowerCase();
  if (tempOrderBy === 'createdAt' || tempOrderBy === 'updatedAt') {
    orderBy = tempOrderBy;
  }
  const tempOrder = queryParams.order?.toUpperCase();
  if (tempOrder === 'ASC' || tempOrder === 'DESC') {
    order = tempOrder;
  }

  return {
    offset,
    limit,
    order,
    orderBy,
  };
};
