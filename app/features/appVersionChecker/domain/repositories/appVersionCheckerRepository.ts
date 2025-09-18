import {DataState} from '@app/common/resources/DataState';
import {CurrentStoreAppVersionEntity} from '../entities/currentStoreAppVersion';

interface AppVersionCheckerRepository {
  getCurrentStoreAppVersion(): Promise<
    DataState<CurrentStoreAppVersionEntity[]>
  >;
}

export type {AppVersionCheckerRepository};
