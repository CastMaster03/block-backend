import { Response as ExpressResponse } from 'express';

export const response = (
  success: boolean,
  message: string,
  payload?: any,
  code?: number,
  res?: ExpressResponse
) => {
  const isArray = Array.isArray(payload);
  const count = isArray ? payload.length : undefined;

  const result = {
    status: success ? 'success' : 'error',
    message,
    ...(success
      ? { data: payload, count }
      : { error: payload instanceof Error ? payload.message : payload }),
    code: code ?? (success ? 200 : 500),
  };

  if (res) {
    return res.status(result.code).json(result);
  }

  return result;
};
