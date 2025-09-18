import {DataState} from '@app/common/resources/DataState';
import {AuthenticatedUserEntity} from '../entities/authenticatedUser';
import {
  LoginRequestParams,
  CreatePasswordRequestParams,
  ResetPasswordRequestParams,
  ResetPasswordResponse,
  VerifyAccountRequestParams,
  VerifyAccountResponse,
} from '@app/features/auth/domain/data_sources/authDataSource';

interface AuthRepository {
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

export type {AuthRepository};
