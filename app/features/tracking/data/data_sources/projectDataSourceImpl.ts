import {TRACKING_SERVICE_URL} from '@app/common/constants/apiConstants';
import {DataState} from '@app/common/resources/DataState';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import {
  GetAllProjectsRequestParams,
  GetProjectDetailsRequestParams,
  GetSupportAgentRequestParams,
  ProjectDataSource,
} from '@app/features/tracking/domain/data_sources/projectDataSource';
import {
  ProjectEntity,
  ProjectType,
} from '@app/features/tracking/domain/entities/project';
import {ProjectDetailEntity} from '@app/features/tracking/domain/entities/projectDetail';
import {injectable} from 'inversify';
import {ApiSupportAgent} from '../models/apiSupportAgent';

const projectHttpHandler = new HttpRequestHandler(TRACKING_SERVICE_URL);
const PROCEDURE_PROJECT_TYPES = [ProjectType.PROCEDURE, ProjectType.DESKTOP];

@injectable()
class ProjectDataSourceImpl implements ProjectDataSource {
  async getSupportAgent(
    params: GetSupportAgentRequestParams,
  ): Promise<DataState<ApiSupportAgent>> {
    return await projectHttpHandler.get<ApiSupportAgent>(
      `/customer/agent?cid=${params.cid}`,
      params.token,
    );
  }

  async getAll({
    token,
    cid,
  }: GetAllProjectsRequestParams): Promise<DataState<ProjectEntity[]>> {
    return await projectHttpHandler.get<ProjectEntity[]>(
      `/customer/projects/?cid=${cid}`,
      token,
    );
  }

  async getProjectDetails({
    projectId,
    token,
    projectType,
    cid,
  }: GetProjectDetailsRequestParams): Promise<DataState<ProjectDetailEntity>> {
    if (PROCEDURE_PROJECT_TYPES.includes(projectType)) {
      return await projectHttpHandler.get<ProjectDetailEntity>(
        `/customer/projects/procedure?type=${projectType}&cid=${cid}`,
        token,
      );
    }
    return await projectHttpHandler.get<ProjectDetailEntity>(
      `/customer/projects/${projectId}?cid=${cid}`,
      token,
    );
  }
}

export {ProjectDataSourceImpl};
