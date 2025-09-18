import {USER_SERVICE_URL} from '@app/common/constants/apiConstants';
import {DataState} from '@app/common/resources/DataState';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import {APIDigitalIdentity} from '@app/features/actions/data/models/apiDigitalIdentity';
import {DigitalIdentityDataSource} from '../../domain/data_sources/digitalIdentityDataSource';
import {injectable} from 'inversify';

const proposalHttpHandler = new HttpRequestHandler(USER_SERVICE_URL);

@injectable()
class ApiDigitalIdentityDataSourceImpl implements DigitalIdentityDataSource {
  async getDigitalIdentity(
    accountUuid: string,
    accessToken: string,
  ): Promise<DataState<APIDigitalIdentity>> {
    const response = await proposalHttpHandler.get<APIDigitalIdentity>(
      `/users/account-management/accounts/${accountUuid}/profile`,
      accessToken,
    );

    return response;
  }
}

export default ApiDigitalIdentityDataSourceImpl;
