import {injectable} from 'inversify';
import {DemosInAppRepository} from '../../domain/repositories/demosInAppRepository';
import {
  DemosInAppDataSource,
  GetOnboardingVideoTutorialsRequest,
} from '../../domain/data_sources/demosInAppDataSource';
import {VideoTutorial} from '../../domain/entities/videoTutorial';
import {container, TYPES} from '@app/common/inversify.config';

@injectable()
export class DemosInAppRepositoryImpl implements DemosInAppRepository {
  private readonly dataSource: DemosInAppDataSource;

  constructor() {
    this.dataSource = container.get<DemosInAppDataSource>(
      TYPES.DemosInAppDataSource,
    );
  }

  async getOnboardingVideoTutorials(
    params: GetOnboardingVideoTutorialsRequest,
  ): Promise<VideoTutorial[]> {
    return this.dataSource.getOnboardingVideoTutorials(params);
  }
}
