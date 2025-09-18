import {
  ApiResponseErrors,
  USER_SERVICE_URL,
} from '@app/common/constants/apiConstants';
import {
  DataFailed,
  DataState,
  DataSuccess,
} from '@app/common/resources/DataState';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import {injectable} from 'inversify';
import UserDataSource from '../../domain/data_sources/UserDataSource';
import {UserEntity} from '../../domain/entities/User';
import {ApiUser, Convert} from '../models/ApiUser';

const userHttpHandler = new HttpRequestHandler(USER_SERVICE_URL);

@injectable()
class ApiUserDataSourceImpl implements UserDataSource {
  async getMyData(accessToken: string): Promise<DataState<UserEntity>> {
    try {
      const response = await userHttpHandler.get<ApiUser>(
        '/users/mydata',
        accessToken,
      );

      if (response instanceof DataSuccess) {
        const authenticatedUserEntity = Convert.toEntity(response.data);
        return new DataSuccess(authenticatedUserEntity);
      }

      return response;
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }

  async notifyWebChanges(
    accessToken: string,
    accountUuid: string,
  ): Promise<DataState<{message: string}>> {
    try {
      return await userHttpHandler.post<{message: string}>(
        {},
        `/accounts/account-management/web-changes/${accountUuid}/notify`,
        accessToken,
      );
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }
}

export default ApiUserDataSourceImpl;
