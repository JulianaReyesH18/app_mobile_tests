import {container, TYPES} from '@app/common/inversify.config';
import {DataState, DataFailed} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {ProjectEntity} from '@app/features/tracking/domain/entities/project';
import {ProjectRepository} from '@app/features/tracking/domain/repositories/projectRepository';
import {injectable} from 'inversify';

interface GetAllProjectsUseCaseParams {
  cid: string;
}

@injectable()
class GetAllProjectsUseCaseImpl
  implements
    UseCase<DataState<ProjectEntity[] | null>, GetAllProjectsUseCaseParams>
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
  }: GetAllProjectsUseCaseParams): Promise<DataState<ProjectEntity[] | null>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (!accessToken) {
      return new DataFailed('Token is not valid');
    }

    const projects = await this.repository.getAll({
      token: accessToken,
      cid,
    });

    return projects;
  }
}

export default GetAllProjectsUseCaseImpl;
