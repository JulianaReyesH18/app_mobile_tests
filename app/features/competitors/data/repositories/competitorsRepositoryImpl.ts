import {container, TYPES} from '@app/common/inversify.config';
import {injectable} from 'inversify';

import {
  DataFailed,
  DataState,
  DataSuccess,
} from '@app/common/resources/DataState';
import {CompetitorsDataSource} from '../../domain/data_sources/competitorsDataSource';
import HistoricalScoringEntity from '../../domain/entities/historicalScoring';
import HistoricalScoringRequestParams from '../../domain/entities/historicalScoringRequestParams';
import {CompetitorsRepository} from '../../domain/repositories/competitorsRepository';
import ApiHistoricalScoring, {Convert} from '../models/apiHistoricalScoring';
import {
  CompetitorsRequestParams,
  AddCompetitorsRequestParams,
  RemoveCompetitorsRequestParams,
} from '../../domain/entities/competitorsRequestParams';

import {CompetitorsEntity} from '@app/features/competitors/domain/entities/competitors';
import {
  ApiAddCompetitorResponse,
  ApiRemoveCompetitorResponse,
  Convert as CompetitorsConvert,
} from '../models/apiCompetitors';

@injectable()
class CompetitorsRepositoryImpl implements CompetitorsRepository {
  private dataSource: CompetitorsDataSource;

  constructor() {
    this.dataSource = container.get<CompetitorsDataSource>(
      TYPES.CompetitorsDataSource,
    );
  }

  async getHistoricalScoring(
    params: HistoricalScoringRequestParams,
  ): Promise<DataState<HistoricalScoringEntity>> {
    const data: DataState<ApiHistoricalScoring> =
      await this.dataSource.getHistoricalScoring(params);

    if (data instanceof DataSuccess) {
      return new DataSuccess(Convert.toEntity(data.data));
    }
    return new DataFailed(data.error!);
  }

  async getCompetitors(
    params: CompetitorsRequestParams,
  ): Promise<DataState<CompetitorsEntity[]>> {
    const data = await this.dataSource.getCompetitors(params);

    if (data instanceof DataSuccess) {
      return new DataSuccess(data.data);
    }
    return new DataFailed(data.error!);
  }

  async getScoringSummary(
    params: CompetitorsRequestParams,
  ): Promise<DataState<CompetitorsEntity>> {
    const data = await this.dataSource.getScoringSummary(params);

    if (data instanceof DataSuccess) {
      return new DataSuccess(data.data);
    }
    return new DataFailed(data.error!);
  }

  async addCompetitor(
    params: AddCompetitorsRequestParams,
  ): Promise<DataState<ApiAddCompetitorResponse>> {
    try {
      return await this.dataSource.addCompetitor(params);
    } catch (error) {
      return new DataFailed(`Failed to add competitor: ${error}`);
    }
  }

  async removeCompetitor(
    params: RemoveCompetitorsRequestParams,
  ): Promise<DataState<ApiRemoveCompetitorResponse>> {
    try {
      return await this.dataSource.removeCompetitor(params);
    } catch (error) {
      return new DataFailed(`Failed to remove competitor: ${error}`);
    }
  }
}

export default CompetitorsRepositoryImpl;
