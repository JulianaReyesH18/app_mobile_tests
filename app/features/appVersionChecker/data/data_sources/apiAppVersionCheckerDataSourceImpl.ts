import {DataState, DataSuccess} from '@app/common/resources/DataState';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import {injectable} from 'inversify';
import {AppVersionCheckerDataSource} from '../../domain/data_sources/appVersionCheckerDataSource';
import {CurrentStoreAppVersionEntity} from '../../domain/entities/currentStoreAppVersion';
import {
  ApiCurrentStoreAppVersion,
  Convert,
} from '../models/apiCurrentStoreAppVersion';
import {TOOLING_SERVICE_URL} from '@app/common/constants/apiConstants';

const httpHandler = new HttpRequestHandler(TOOLING_SERVICE_URL);

@injectable()
class ApiAppVersionCheckerDataSourceImpl
  implements AppVersionCheckerDataSource
{
  async getCurrentStoreAppVersion(): Promise<
    DataState<CurrentStoreAppVersionEntity[]>
  > {
    const response = await httpHandler.get<ApiCurrentStoreAppVersion[]>(
      `/mobile-app-version-checker`,
    );

    if (response instanceof DataSuccess) {
      return new DataSuccess(response.data!.map(Convert.toEntity));
    }

    return response;
  }
}

export default ApiAppVersionCheckerDataSourceImpl;
