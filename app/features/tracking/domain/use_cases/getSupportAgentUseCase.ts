import {container, TYPES} from '@app/common/inversify.config';
import {DataState, DataFailed} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {ProjectRepository} from '@app/features/tracking/domain/repositories/projectRepository';
import {injectable} from 'inversify';
import {SupportAgentEntity} from '../entities/projectAgent';

interface GetSupportAgentParams {
  cid: string;
}

@injectable()
class GetSupportAgentUseCase
  implements
    UseCase<DataState<SupportAgentEntity | null>, GetSupportAgentParams>
{
  private repository: ProjectRepository;
  private authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<ProjectRepository>(TYPES.ProjectRepository);
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute({
    cid,
  }: GetSupportAgentParams): Promise<DataState<SupportAgentEntity | null>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (!accessToken) {
      return new DataFailed('Token is not valid');
    }

    const projects = await this.repository.getSupportAgent({
      token: accessToken,
      cid,
    });

    return projects;
  }
}

export default GetSupportAgentUseCase;
