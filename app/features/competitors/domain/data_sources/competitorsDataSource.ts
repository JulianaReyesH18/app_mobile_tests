import {DataState} from '@app/common/resources/DataState';
import HistoricalScoringRequestParams from '../entities/historicalScoringRequestParams';
import ApiHistoricalScoring from '../../data/models/apiHistoricalScoring';
import {
  CompetitorsRequestParams,
  AddCompetitorsRequestParams,
  RemoveCompetitorsRequestParams,
} from '../entities/competitorsRequestParams';

import {CompetitorsEntity} from '@app/features/competitors/domain/entities/competitors';
import {
  ApiAddCompetitorResponse,
  ApiRemoveCompetitorResponse,
} from '../../data/models/apiCompetitors';

interface CompetitorsDataSource {
  getHistoricalScoring(
    params: HistoricalScoringRequestParams,
  ): Promise<DataState<ApiHistoricalScoring>>;

  getScoringSummary(
    params: CompetitorsRequestParams,
  ): Promise<DataState<CompetitorsEntity>>;

  getCompetitors(
    params: CompetitorsRequestParams,
  ): Promise<DataState<CompetitorsEntity[]>>;

  addCompetitor(
    params: AddCompetitorsRequestParams,
  ): Promise<DataState<ApiAddCompetitorResponse>>;

  removeCompetitor(
    params: RemoveCompetitorsRequestParams,
  ): Promise<DataState<ApiRemoveCompetitorResponse>>;
}

export type {CompetitorsDataSource};
