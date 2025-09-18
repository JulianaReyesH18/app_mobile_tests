import {
  ApiResponseErrors,
  USER_SERVICE_URL,
} from '@app/common/constants/apiConstants';
import {
  DataFailed,
  DataState,
  DataSuccess,
} from '@app/common/resources/DataState';
import {injectable} from 'inversify';
import {
  AuthDataSource,
  LoginRequestParams,
  ResetPasswordRequestParams,
  ResetPasswordResponse,
  VerifyAccountRequestParams,
  VerifyAccountResponse,
} from '../../domain/data_sources/authDataSource';
import {AuthenticatedUserEntity} from '../../domain/entities/authenticatedUser';
import {Convert} from '../models/apiAuthenticatedUser';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';

export const authHttpHandler = new HttpRequestHandler(USER_SERVICE_URL);

@injectable()
class ApiAuthDataSourceImpl implements AuthDataSource {
  async login({
    phone,
    password,
  }: LoginRequestParams): Promise<DataState<AuthenticatedUserEntity>> {
    try {
      const response = await fetch(`${USER_SERVICE_URL}/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          username: phone,
          password: password,
        }),
      });

      return await this.handleResponse(response);
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }

  async refreshToken(
    refreshToken: string,
  ): Promise<DataState<AuthenticatedUserEntity>> {
    try {
      const response = await fetch(`${USER_SERVICE_URL}/token/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          refresh: refreshToken,
        }),
      });

      return await this.handleResponse(response);
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }

  async resetPassword({
    password,
    token,
  }: ResetPasswordRequestParams): Promise<DataState<ResetPasswordResponse>> {
    return await authHttpHandler.post<ResetPasswordResponse>(
      {
        password,
      },
      '/password/reset/',
      token,
    );
  }

  async createPassword({
    password,
    token,
  }: ResetPasswordRequestParams): Promise<DataState<AuthenticatedUserEntity>> {
    return await authHttpHandler.post<AuthenticatedUserEntity>(
      {
        password: password,
      },
      '/users/account-management/password',
      token,
    );
  }

  async verifyAccount({
    phoneNumber,
  }: VerifyAccountRequestParams): Promise<DataState<VerifyAccountResponse>> {
    return await authHttpHandler.post<VerifyAccountResponse>(
      {
        phone_number: phoneNumber,
      },
      '/users/account-management/verification',
    );
  }

  private async handleResponse(
    response: Response,
  ): Promise<DataState<AuthenticatedUserEntity>> {
    if (response.status === 200) {
      const jsonResponse = await response.json();
      const authenticatedUserEntity = Convert.toEntity(jsonResponse);
      return new DataSuccess(authenticatedUserEntity);
    } else if (response.status === 401) {
      return new DataFailed(ApiResponseErrors.Unauthorized);
    } else if (response.status === 400) {
      return new DataFailed(ApiResponseErrors.BadRequest);
    } else {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }
}

export {ApiAuthDataSourceImpl};
