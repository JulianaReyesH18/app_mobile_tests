import {injectable} from 'inversify';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {
  SaveBriefProgressRequest,
  SaveBriefProgressResponse,
} from '../data/models/apiBrief';
import BriefRepository from '../domain/repositories/briefRepository';
import {UseCase} from '@app/common/use_cases/use_case';
import {container, TYPES} from '@app/common/inversify.config';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';

type SaveBriefProgressUseCaseParams = Omit<
  SaveBriefProgressRequest,
  'accessToken'
>;

@injectable()
class SaveBriefProgressUseCase
  implements
    UseCase<
      DataState<SaveBriefProgressResponse>,
      SaveBriefProgressUseCaseParams
    >
{
  private readonly repository: BriefRepository;
  private readonly authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<BriefRepository>(TYPES.BriefRepository);
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute(
    params: SaveBriefProgressRequest,
  ): Promise<DataState<SaveBriefProgressResponse>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();

      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      return this.repository.saveBriefProgress({
        ...params,
        accessToken,
      });
    } catch (error) {
      return new DataFailed(`Failed to get brief: ${error}`);
    }
  }
}

export default SaveBriefProgressUseCase;
