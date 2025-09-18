import {DataState} from '@app/common/resources/DataState';
import {CurrentStoreAppVersionEntity} from '../entities/currentStoreAppVersion';

interface AppVersionCheckerDataSource {
  getCurrentStoreAppVersion(): Promise<
    DataState<CurrentStoreAppVersionEntity[]>
  >;
}

export type {AppVersionCheckerDataSource};
