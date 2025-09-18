import {injectable} from 'inversify';
import {DemosInAppRepository} from '../repositories/demosInAppRepository';
import {VideoTutorial} from '../entities/videoTutorial';
import {container, TYPES} from '@app/common/inversify.config';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {DataFailed, DataSuccess} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';

@injectable()
export class GetOnboardingVideoTutorialsUseCase
  implements UseCase<DataSuccess<VideoTutorial[]> | DataFailed, void>
{
  private readonly repository: DemosInAppRepository;
  private readonly authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<DemosInAppRepository>(
      TYPES.DemosInAppRepository,
    );
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute(): Promise<DataSuccess<VideoTutorial[]> | DataFailed> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    const response = await this.repository.getOnboardingVideoTutorials({
      accessToken,
    });
    return new DataSuccess(response);
  }
}
