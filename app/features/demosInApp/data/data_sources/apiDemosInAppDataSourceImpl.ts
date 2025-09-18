import {injectable} from 'inversify';
import {
  DemosInAppDataSource,
  GetOnboardingVideoTutorialsRequest,
  VideoTutorialResponse,
} from '../../domain/data_sources/demosInAppDataSource';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import {USER_SERVICE_URL} from '@app/common/constants/apiConstants';

const httpHandler = new HttpRequestHandler(USER_SERVICE_URL);

@injectable()
export class ApiDemosInAppDataSourceImpl implements DemosInAppDataSource {
  async getOnboardingVideoTutorials(
    params: GetOnboardingVideoTutorialsRequest,
  ): Promise<VideoTutorialResponse> {
    const response = await httpHandler.get<VideoTutorialResponse>(
      '/demos/video-tutorials/onboarding',
      params.accessToken,
    );
    return response.data ?? [];
  }
}
