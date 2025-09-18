import {DataState} from '@app/common/resources/DataState';
import HistoricalScoringEntity from '../entities/historicalScoring';
import HistoricalScoringRequestParams from '../entities/historicalScoringRequestParams';
import {
  CompetitorsRequestParams,
  AddCompetitorsRequestParams,
  RemoveCompetitorsRequestParams,
} from '../entities/competitorsRequestParams';
import {
  CompetitorsEntity,
  AddCompetitorResponse,
  RemoveCompetitorResponse,
} from '../entities/competitors';

interface CompetitorsRepository {
  getHistoricalScoring(
    params: HistoricalScoringRequestParams,
  ): Promise<DataState<HistoricalScoringEntity>>;

  getCompetitors(
    params: CompetitorsRequestParams,
  ): Promise<DataState<CompetitorsEntity[]>>;

  getScoringSummary(
    params: CompetitorsRequestParams,
  ): Promise<DataState<CompetitorsEntity>>;

  addCompetitor(
    params: AddCompetitorsRequestParams,
  ): Promise<DataState<AddCompetitorResponse>>;

  removeCompetitor(
    params: RemoveCompetitorsRequestParams,
  ): Promise<DataState<RemoveCompetitorResponse>>;
}

export type {CompetitorsRepository};
