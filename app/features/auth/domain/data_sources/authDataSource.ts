import {DataState} from '@app/common/resources/DataState';
import {AuthenticatedUserEntity} from '../entities/authenticatedUser';

interface AuthDataSource {
  login({
    phone,
    password,
  }: LoginRequestParams): Promise<DataState<AuthenticatedUserEntity>>;

  refreshToken(
    refreshToken: string,
  ): Promise<DataState<AuthenticatedUserEntity>>;

  resetPassword(
    params: ResetPasswordRequestParams,
  ): Promise<DataState<ResetPasswordResponse>>;

  createPassword(
    params: CreatePasswordRequestParams,
  ): Promise<DataState<AuthenticatedUserEntity>>;

  verifyAccount(
    params: VerifyAccountRequestParams,
  ): Promise<DataState<VerifyAccountResponse>>;
}

export interface ResetPasswordRequestParams {
  password: string;
  token: string;
}
export interface CreatePasswordRequestParams {
  password: string;
  token: string;
}

export interface ResetPasswordResponse {
  message: string;
}

export interface LoginRequestParams {
  phone: string;
  password: string;
}

export interface VerifyAccountRequestParams {
  phoneNumber: string;
}

export interface VerifyAccountResponse {
  access_token: string;
  refresh_token: string;
}

export type {AuthDataSource};
