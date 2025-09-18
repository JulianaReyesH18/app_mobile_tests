import {injectable} from 'inversify';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {
  GetBriefProgressRequestParams,
  BriefProgressResponse,
} from '../data/models/apiBrief';
import type BriefRepository from '../domain/repositories/briefRepository';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {container, TYPES} from '@app/common/inversify.config';
import {UseCase} from '@app/common/use_cases/use_case';

type GetBriefProgressUseCaseParams = Omit<
  GetBriefProgressRequestParams,
  'accessToken'
>;

@injectable()
class GetBriefProgressUseCase
  implements
    UseCase<DataState<BriefProgressResponse>, GetBriefProgressUseCaseParams>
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
    params: GetBriefProgressUseCaseParams,
  ): Promise<DataState<BriefProgressResponse>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();

      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      return this.repository.getBriefProgress({
        ...params,
        accessToken,
      });
    } catch (error) {
      return new DataFailed(`Failed to get brief progress: ${error}`);
    }
  }
}

export default GetBriefProgressUseCase;
