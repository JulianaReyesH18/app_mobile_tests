import {TYPES, container} from '@app/common/inversify.config';

import {DataState} from '@app/common/resources/DataState';
import {injectable} from 'inversify';
import UserDataSource from '../../domain/data_sources/UserDataSource';
import {UserEntity} from '../../domain/entities/User';
import UserRepository from '../../domain/repositories/UserRepository';

@injectable()
class UserRepositoryImpl implements UserRepository {
  private dataSource: UserDataSource;

  constructor() {
    this.dataSource = container.get<UserDataSource>(TYPES.UserDataSource);
  }

  getMyData(accessToken: string): Promise<DataState<UserEntity>> {
    return this.dataSource.getMyData(accessToken);
  }

  notifyWebChanges(
    accessToken: string,
    accountUuid: string,
  ): Promise<DataState<{message: string}>> {
    return this.dataSource.notifyWebChanges(accessToken, accountUuid);
  }
}

export default UserRepositoryImpl;
