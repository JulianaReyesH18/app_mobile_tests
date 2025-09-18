import {DataState} from '@app/common/resources/DataState';
import {UserEntity} from '../entities/User';

interface UserRepository {
  getMyData(accessToken: string): Promise<DataState<UserEntity>>;
  notifyWebChanges(
    accessToken: string,
    accountUuid: string,
  ): Promise<DataState<{message: string}>>;
}

export default UserRepository;
