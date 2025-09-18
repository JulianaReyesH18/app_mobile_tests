import {DataState} from '@app/common/resources/DataState';
import {
  GetAllProjectsRequestParams,
  GetProjectDetailsRequestParams,
  GetSupportAgentRequestParams,
} from '@app/features/tracking/domain/data_sources/projectDataSource';
import {ProjectEntity} from '@app/features/tracking/domain/entities/project';
import {ProjectDetailEntity} from '@app/features/tracking/domain/entities/projectDetail';
import {SupportAgentEntity} from '../entities/projectAgent';

interface ProjectRepository {
  getAll(
    params: GetAllProjectsRequestParams,
  ): Promise<DataState<ProjectEntity[]>>;
  getProjectDetails(
    params: GetProjectDetailsRequestParams,
  ): Promise<DataState<ProjectDetailEntity>>;
  getSupportAgent(
    params: GetSupportAgentRequestParams,
  ): Promise<DataState<SupportAgentEntity>>;
}

export type {ProjectRepository};
