import {VideoTutorial} from '../entities/videoTutorial';
import {GetOnboardingVideoTutorialsRequest} from '../data_sources/demosInAppDataSource';

export interface DemosInAppRepository {
  getOnboardingVideoTutorials(
    params: GetOnboardingVideoTutorialsRequest,
  ): Promise<VideoTutorial[]>;
}
