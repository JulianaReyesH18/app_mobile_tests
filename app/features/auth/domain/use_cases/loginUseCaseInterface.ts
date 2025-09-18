import {DataState} from '@app/common/resources/DataState';
import {AuthenticatedUserEntity} from '../entities/authenticatedUser';
import {LoginRequestParams} from '../data_sources/authDataSource';

interface LoginUseCase {
  execute({
    phone,
    password,
  }: LoginRequestParams): Promise<DataState<AuthenticatedUserEntity>>;
}

export type {LoginUseCase};
