import {container, TYPES} from '@app/common/inversify.config';
import {DataState, DataFailed} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {ProjectDetailEntity} from '@app/features/tracking/domain/entities/projectDetail';
import {ProjectRepository} from '@app/features/tracking/domain/repositories/projectRepository';
import {injectable} from 'inversify';
import {ProjectType} from '../entities/project';

interface GetProjectDetailUseCaseParams {
  projectId: string;
  projectType: ProjectType;
  cid: string;
}

@injectable()
class GetProjectDetailUseCaseImpl
  implements
    UseCase<
      DataState<ProjectDetailEntity | null>,
      GetProjectDetailUseCaseParams
    >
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
    projectId,
    projectType,
    cid,
  }: GetProjectDetailUseCaseParams): Promise<
    DataState<ProjectDetailEntity | null>
  > {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (!accessToken) {
      return new DataFailed('Token is not valid');
    }

    const projects = await this.repository.getProjectDetails({
      token: accessToken,
      projectId,
      projectType,
      cid,
    });

    return projects;
  }
}

export default GetProjectDetailUseCaseImpl;
