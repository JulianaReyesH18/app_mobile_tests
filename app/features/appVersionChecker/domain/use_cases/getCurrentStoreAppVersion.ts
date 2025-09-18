import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {CurrentStoreAppVersionEntity} from '../entities/currentStoreAppVersion';
import {AppVersionCheckerRepository} from '../repositories/appVersionCheckerRepository';

@injectable()
class GetCurrentStoreAppVersionUseCase
  implements UseCase<DataState<CurrentStoreAppVersionEntity[]>, null>
{
  private repository: AppVersionCheckerRepository;

  constructor() {
    this.repository = container.get<AppVersionCheckerRepository>(
      TYPES.AppVersionCheckerRepository,
    );
  }

  async execute(): Promise<DataState<CurrentStoreAppVersionEntity[]>> {
    try {
      return await this.repository.getCurrentStoreAppVersion();
    } catch (error) {
      return new DataFailed('Error');
    }
  }
}

export default GetCurrentStoreAppVersionUseCase;
