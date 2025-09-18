import {VideoTutorial} from '../entities/videoTutorial';

export interface GetOnboardingVideoTutorialsRequest {
  accessToken: string;
}

export type VideoTutorialResponse = VideoTutorial[];

export interface DemosInAppDataSource {
  getOnboardingVideoTutorials(
    params: GetOnboardingVideoTutorialsRequest,
  ): Promise<VideoTutorialResponse>;
}
