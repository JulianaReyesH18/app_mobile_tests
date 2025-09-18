import {container, TYPES} from '@app/common/inversify.config';
import {DataState} from '@app/common/resources/DataState';
import {injectable} from 'inversify';
import {AppVersionCheckerDataSource} from '../../domain/data_sources/appVersionCheckerDataSource';
import {CurrentStoreAppVersionEntity} from '../../domain/entities/currentStoreAppVersion';
import {AppVersionCheckerRepository} from '../../domain/repositories/appVersionCheckerRepository';

@injectable()
class AppVersionCheckerRepositoryImpl implements AppVersionCheckerRepository {
  private dataSource: AppVersionCheckerDataSource;

  constructor() {
    this.dataSource = container.get<AppVersionCheckerDataSource>(
      TYPES.AppVersionCheckerDataSource,
    );
  }

  async getCurrentStoreAppVersion(): Promise<
    DataState<CurrentStoreAppVersionEntity>
  > {
    return await this.dataSource.getCurrentStoreAppVersion();
  }
}

export default AppVersionCheckerRepositoryImpl;
