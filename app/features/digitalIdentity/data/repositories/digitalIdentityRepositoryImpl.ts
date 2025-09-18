import {container, TYPES} from '@app/common/inversify.config';
import {
  DataFailed,
  DataState,
  DataSuccess,
} from '@app/common/resources/DataState';
import {APIDigitalIdentity} from '@app/features/actions/data/models/apiDigitalIdentity';
import {DigitalIdentityDataSource} from '../../domain/data_sources/digitalIdentityDataSource';
import {DigitalIdentityEntity} from '../../domain/entities/digitalIdentityEntity';
import {DigitalIdentityRepository} from '../../domain/repositories/digitalIdentityRepository';
import {injectable} from 'inversify';
import {Convert as APIDigitalIdentityConvert} from '@app/features/actions/data/models/apiDigitalIdentity';

@injectable()
class DigitalIdentityRepositoryImpl implements DigitalIdentityRepository {
  private dataSource: DigitalIdentityDataSource;

  constructor() {
    this.dataSource = container.get<DigitalIdentityDataSource>(
      TYPES.DigitalIdentityDataSource,
    );
  }

  async getDigitalIdentity(
    accountUuid: string,
    accessToken: string,
  ): Promise<DataState<DigitalIdentityEntity>> {
    const data: DataState<APIDigitalIdentity> =
      await this.dataSource.getDigitalIdentity(accountUuid, accessToken);

    if (data instanceof DataSuccess) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const dataObject = data.data as APIDigitalIdentity;

      return new DataSuccess(APIDigitalIdentityConvert.toEntity(data.data));
    } else {
      return new DataFailed(data.error!);
    }
  }
}

export default DigitalIdentityRepositoryImpl;
