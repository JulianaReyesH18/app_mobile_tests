import {DataState} from '@app/common/resources/DataState';
import {
  ProjectEntity,
  ProjectType,
} from '@app/features/tracking/domain/entities/project';
import {ProjectDetailEntity} from '@app/features/tracking/domain/entities/projectDetail';
import {ApiSupportAgent} from '../../data/models/apiSupportAgent';

interface ProjectDataSource {
  getAll(
    params: GetAllProjectsRequestParams,
  ): Promise<DataState<ProjectEntity[]>>;
  getProjectDetails(
    params: GetProjectDetailsRequestParams,
  ): Promise<DataState<ProjectDetailEntity>>;
  getSupportAgent(
    params: GetSupportAgentRequestParams,
  ): Promise<DataState<ApiSupportAgent>>;
}

interface BaseProjectRequestParams {
  cid: string;
  token: string;
}

export interface GetAllProjectsRequestParams extends BaseProjectRequestParams {}

export interface GetProjectDetailsRequestParams
  extends BaseProjectRequestParams {
  projectId: string;
  projectType: ProjectType;
}

export interface GetSupportAgentRequestParams
  extends BaseProjectRequestParams {}

export type {ProjectDataSource};
