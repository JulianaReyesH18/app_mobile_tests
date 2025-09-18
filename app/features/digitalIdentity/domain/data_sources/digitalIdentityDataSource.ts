import {DataState} from '@app/common/resources/DataState';
import {APIDigitalIdentity} from '@app/features/actions/data/models/apiDigitalIdentity';

interface DigitalIdentityDataSource {
  getDigitalIdentity(
    accountUuid: string,
    accessToken: string,
  ): Promise<DataState<APIDigitalIdentity>>;
}

export type {DigitalIdentityDataSource};
