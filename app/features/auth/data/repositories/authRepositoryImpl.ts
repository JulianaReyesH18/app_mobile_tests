import {TYPES, container} from '@app/common/inversify.config';

import {injectable} from 'inversify';
import {AuthenticatedUserEntity} from '../../domain/entities/authenticatedUser';
import {AuthRepository} from '../../domain/repositories/authRepository';
import {
  AuthDataSource,
  LoginRequestParams,
  ResetPasswordRequestParams,
  ResetPasswordResponse,
  VerifyAccountRequestParams,
  VerifyAccountResponse,
} from '../../domain/data_sources/authDataSource';
import {DataState} from '@app/common/resources/DataState';

@injectable()
class AuthRepositoryImpl implements AuthRepository {
  private authDataSource: AuthDataSource;

  constructor() {
    this.authDataSource = container.get<AuthDataSource>(TYPES.AuthDataSource);
  }

  async login({
    phone,
    password,
  }: LoginRequestParams): Promise<DataState<AuthenticatedUserEntity>> {
    return this.authDataSource.login({phone, password});
  }

  async refreshToken(
    refreshToken: string,
  ): Promise<DataState<AuthenticatedUserEntity>> {
    return this.authDataSource.refreshToken(refreshToken);
  }

  async resetPassword(
    params: ResetPasswordRequestParams,
  ): Promise<DataState<ResetPasswordResponse>> {
    return this.authDataSource.resetPassword(params);
  }

  async createPassword(
    params: ResetPasswordRequestParams,
  ): Promise<DataState<AuthenticatedUserEntity>> {
    return this.authDataSource.createPassword(params);
  }

  async verifyAccount(
    params: VerifyAccountRequestParams,
  ): Promise<DataState<VerifyAccountResponse>> {
    return this.authDataSource.verifyAccount(params);
  }
}

export {AuthRepositoryImpl};
