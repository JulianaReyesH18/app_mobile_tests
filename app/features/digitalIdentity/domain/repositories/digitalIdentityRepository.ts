import {DataState} from '@app/common/resources/DataState';
import {DigitalIdentityEntity} from '../entities/digitalIdentityEntity';

interface DigitalIdentityRepository {
  getDigitalIdentity(
    accountUuid: string,
    accessToken: string,
  ): Promise<DataState<DigitalIdentityEntity>>;
}

export type {DigitalIdentityRepository};
