import {SCORING_SERVICE_URL} from '@app/common/constants/apiConstants';
import {
  DataState,
  DataSuccess,
  DataFailed,
} from '@app/common/resources/DataState';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import {injectable} from 'inversify';
import {CompetitorsDataSource} from '../../domain/data_sources/competitorsDataSource';
import HistoricalScoringRequestParams from '../../domain/entities/historicalScoringRequestParams';
import ApiHistoricalScoring from '../models/apiHistoricalScoring';
import {
  CompetitorsRequestParams,
  AddCompetitorsRequestParams,
  RemoveCompetitorsRequestParams,
} from '../../domain/entities/competitorsRequestParams';
import {
  ApiAddCompetitorSubmitRequest,
  ApiAddCompetitorResponse,
  ApiRemoveCompetitorResponse,
  ApiRemoveCompetitorRequest,
  ApiCompetitors,
  Convert as CompetitorsConvert,
} from '../models/apiCompetitors';
import {CompetitorsEntity} from '@app/features/competitors/domain/entities/competitors';

const competitorsHttpHandler = new HttpRequestHandler(SCORING_SERVICE_URL);

@injectable()
class ApiCompetitorsDataSourceImpl implements CompetitorsDataSource {
  async getHistoricalScoring(
    params: HistoricalScoringRequestParams,
  ): Promise<DataState<ApiHistoricalScoring>> {
    const response = await competitorsHttpHandler.get<ApiHistoricalScoring>(
      `/scoring-management/${params.universalId}/history?metric=${params.metric}`,
      params.accessToken,
    );

    return response;
  }

  async getScoringSummary(
    params: CompetitorsRequestParams,
  ): Promise<DataState<CompetitorsEntity>> {
    const response = await competitorsHttpHandler.get<ApiCompetitors>(
      `/scoring-management/${params.universalId}`,
      params.accessToken,
    );

    if (response instanceof DataSuccess) {
      return new DataSuccess(CompetitorsConvert.toEntity(response.data));
    }
    return new DataFailed(response.error!);
  }

  async getCompetitors(
    params: CompetitorsRequestParams,
  ): Promise<DataState<CompetitorsEntity[]>> {
    const {universalId, accessToken} = params;
    const response = await competitorsHttpHandler.get<ApiCompetitors[]>(
      `/scoring-management/${universalId}/list-competitors`,
      accessToken,
    );

    if (response instanceof DataSuccess) {
      return new DataSuccess(CompetitorsConvert.toEntityMap(response.data));
    }
    return new DataFailed(response.error!);
  }

  async addCompetitor(
    params: AddCompetitorsRequestParams,
  ): Promise<DataState<ApiAddCompetitorResponse>> {
    const {universalId, accessToken, competitorUrl} = params;
    const requestBody: ApiAddCompetitorSubmitRequest = {
      universal_id: universalId,
      competitors: competitorUrl,
    };

    const response =
      await competitorsHttpHandler.post<ApiAddCompetitorResponse>(
        requestBody,
        '/competitors/add',
        accessToken,
      );

    return response;
  }

  async removeCompetitor(
    params: RemoveCompetitorsRequestParams,
  ): Promise<DataState<ApiRemoveCompetitorResponse>> {
    const {universalId, accessToken, competitorId} = params;
    const requestBody: ApiRemoveCompetitorRequest = {
      universal_id: universalId,
      competitors: [competitorId],
    };

    const response =
      await competitorsHttpHandler.post<ApiRemoveCompetitorResponse>(
        requestBody,
        '/competitors/remove',
        accessToken,
      );

    return response;
  }
}

export default ApiCompetitorsDataSourceImpl;
