import 'reflect-metadata';

import {ApiResponseErrors} from '@app/common/constants/apiConstants';
import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataSuccess} from '@app/common/resources/DataState';
import {AuthenticatedUserEntity} from '@app/features/auth/domain/entities/authenticatedUser';
import {LoginUseCase} from '@app/features/auth/domain/use_cases/loginUseCaseInterface';

import {
  AuthDataSource,
  LoginRequestParams,
} from '@app/features/auth/domain/data_sources/authDataSource';

describe('LoginUseCaseImpl', () => {
  let loginUseCase: LoginUseCase;

  const authDataSource: jest.Mocked<AuthDataSource> = {
    createPassword: jest.fn(),
    login: jest.fn(),
    refreshToken: jest.fn(),
    resetPassword: jest.fn(),
    verifyAccount: jest.fn(),
  };

  const validCredentials: LoginRequestParams = {
    phone: 'valid-phone-number',
    password: 'valid-password',
  };

  const authenticatedUserEntity: AuthenticatedUserEntity = {
    refresh: 'refresh',
    access: 'access',
  };

  beforeEach(() => {
    container
      .rebind<AuthDataSource>(TYPES.AuthDataSource)
      .toConstantValue(authDataSource);

    loginUseCase = container.get<LoginUseCase>(TYPES.LoginUseCase);
  });

  it('should return a DataSuccess with an AuthenticatedUserEntity', async () => {
    authDataSource.login.mockResolvedValueOnce(
      new DataSuccess(authenticatedUserEntity),
    );

    const result = await loginUseCase.execute(validCredentials);

    expect(result).toBeInstanceOf(DataSuccess);
    expect(result.data).toEqual(authenticatedUserEntity);
    expect(authDataSource.login).toHaveBeenCalledWith(validCredentials);
  });

  it('should return DataFailed with bad-request', async () => {
    authDataSource.login.mockResolvedValueOnce(
      new DataFailed(ApiResponseErrors.BadRequest),
    );

    const result = await loginUseCase.execute({
      password: 'fakePassword',
      phone: 'fakePhone',
    });

    expect(result).toBeInstanceOf(DataFailed);
    expect(result.error).toEqual(ApiResponseErrors.BadRequest);
  });

  it.each([
    ['bad-request', ApiResponseErrors.BadRequest],
    ['unauthorized', ApiResponseErrors.Unauthorized],
    ['unknown', ApiResponseErrors.Unknown],
  ])('should return DataFailed with %s', async (scenario, error) => {
    authDataSource.login.mockResolvedValueOnce(new DataFailed(error));

    const result = await loginUseCase.execute({
      password: 'fakePassword',
      phone: 'fakePhone',
    });

    expect(result).toBeInstanceOf(DataFailed);
    expect(result.error).toEqual(error);
  });
});
