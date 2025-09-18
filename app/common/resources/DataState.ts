export interface DataState<T> {
  data: T | null;
  error: string | null;
  errorCode?: ErrorCode;
}

export class DataSuccess<T> implements DataState<T> {
  data: T;
  error: null;
  errorCode: undefined;
  constructor(data: T) {
    this.data = data;
    this.error = null;
  }
}

export class DataFailed implements DataState<null> {
  data: null;
  error: string;
  errorCode: ErrorCode | undefined;
  constructor(error: string, errorCode?: ErrorCode) {
    this.data = null;
    this.error = error;
    this.errorCode = errorCode;
  }
}

export enum ErrorCode {
  USER_ALREADY_VERIFIED = 'USER_ALREADY_VERIFIED',
  USER_NOT_FOUND = 'USER_NOT_FOUND',
  INVALID_CODE = 'INVALID_CODE',
  CODE_EXPIRED = 'CODE_EXPIRED',
  CODE_NOT_FOUND = 'CODE_NOT_FOUND',
}
