import {container, TYPES} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {injectable} from 'inversify';
import BriefDataSource from '../../domain/data_sources/briefDataSource';
import BriefRepository from '../../domain/repositories/briefRepository';
import {
  ApiBriefResponse,
  GetBriefRequestParams,
  SaveBriefProgressRequest,
  SaveBriefProgressResponse,
  GetBriefProgressRequestParams,
  BriefProgressResponse,
  GetBriefAddressSuggestionsRequestParams,
  GetBriefAddressSuggestionsResponse,
  GetBriefCountriesSuggestionsResponse,
  GetBriefCountriesSuggestionsRequestParams,
} from '../models/apiBrief';

@injectable()
class BriefRepositoryImpl implements BriefRepository {
  private readonly dataSource: BriefDataSource;

  constructor() {
    this.dataSource = container.get<BriefDataSource>(TYPES.BriefDataSource);
  }

  async getBrief(
    params: GetBriefRequestParams,
  ): Promise<DataState<ApiBriefResponse>> {
    try {
      return await this.dataSource.getBrief(params);
    } catch (error) {
      return new DataFailed(`Failed to fetch brief: ${error}`);
    }
  }

  async saveBriefProgress(
    params: SaveBriefProgressRequest,
  ): Promise<DataState<SaveBriefProgressResponse>> {
    return this.dataSource.saveBriefProgress(params);
  }

  async getBriefProgress(
    params: GetBriefProgressRequestParams,
  ): Promise<DataState<BriefProgressResponse>> {
    try {
      return await this.dataSource.getBriefProgress(params);
    } catch (error) {
      return new DataFailed(`Failed to fetch brief progress: ${error}`);
    }
  }

  async getBriefAddressSuggestions(
    params: GetBriefAddressSuggestionsRequestParams,
  ): Promise<DataState<GetBriefAddressSuggestionsResponse>> {
    try {
      return await this.dataSource.getBriefAddressSuggestions(params);
    } catch (error) {
      return new DataFailed(`Failed to fetch brief suggestions: ${error}`);
    }
  }

  async getBriefCountriesSuggestions(
    params: GetBriefCountriesSuggestionsRequestParams,
  ): Promise<DataState<GetBriefCountriesSuggestionsResponse[]>> {
    try {
      return await this.dataSource.getBriefCountriesSuggestions(params);
    } catch (error) {
      return new DataFailed(
        `Failed to fetch brief countries suggestions: ${error}`,
      );
    }
  }
}

export default BriefRepositoryImpl;
