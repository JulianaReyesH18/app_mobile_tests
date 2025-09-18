import {TYPES, container} from '@app/common/inversify.config';
import {
  DataFailed,
  DataState,
  DataSuccess,
} from '@app/common/resources/DataState';
import {
  GetAllProjectsRequestParams,
  GetProjectDetailsRequestParams,
  GetSupportAgentRequestParams,
  ProjectDataSource,
} from '@app/features/tracking/domain/data_sources/projectDataSource';
import {ProjectEntity} from '@app/features/tracking/domain/entities/project';
import {ProjectDetailEntity} from '@app/features/tracking/domain/entities/projectDetail';
import {ProjectRepository} from '@app/features/tracking/domain/repositories/projectRepository';
import {injectable} from 'inversify';
import {SupportAgentEntity} from '../../domain/entities/projectAgent';

@injectable()
class ProjectRepositoryImpl implements ProjectRepository {
  private projectDataSource: ProjectDataSource;

  constructor() {
    this.projectDataSource = container.get<ProjectDataSource>(
      TYPES.ProjectDataSource,
    );
  }

  async getSupportAgent(
    params: GetSupportAgentRequestParams,
  ): Promise<DataState<SupportAgentEntity>> {
    const result = await this.projectDataSource.getSupportAgent(params);

    let resultData = result.data;

    if (result instanceof DataSuccess) {
      const data: SupportAgentEntity = {
        name: resultData!.name,
        description: resultData!.description,
        phase: resultData!.phase,
        imageUrl: resultData!.image_url,
      };

      return new DataSuccess(data);
    }
    return new DataFailed(result.error!);
  }

  async getAll(
    params: GetAllProjectsRequestParams,
  ): Promise<DataState<ProjectEntity[]>> {
    return await this.projectDataSource.getAll(params);
  }

  async getProjectDetails(
    params: GetProjectDetailsRequestParams,
  ): Promise<DataState<ProjectDetailEntity>> {
    return await this.projectDataSource.getProjectDetails(params);
  }
}

export {ProjectRepositoryImpl};
