// loginUseCase.ts

import {TYPES, container} from '@app/common/inversify.config';
import {DataState} from '@app/common/resources/DataState';
import {injectable} from 'inversify';
import {AuthenticatedUserEntity} from '../entities/authenticatedUser';
import {AuthRepository} from '../repositories/authRepository';
import {LoginUseCase} from './loginUseCaseInterface';
import {LoginRequestParams} from '@app/features/auth/domain/data_sources/authDataSource';

@injectable()
class LoginUseCaseImpl implements LoginUseCase {
  private authRepository: AuthRepository;

  constructor() {
    this.authRepository = container.get<AuthRepository>(TYPES.AuthRepository);
  }

  async execute({
    phone,
    password,
  }: LoginRequestParams): Promise<DataState<AuthenticatedUserEntity>> {
    return this.authRepository.login({password, phone});
  }
}

export default LoginUseCaseImpl;
