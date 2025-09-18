import {DataState} from '@app/common/resources/DataState';
import {
  ApiBriefResponse,
  GetBriefRequestParams,
  SaveBriefProgressRequest,
  SaveBriefProgressResponse,
  GetBriefProgressRequestParams,
  BriefProgressResponse,
  GetBriefAddressSuggestionsRequestParams,
  GetBriefAddressSuggestionsResponse,
  GetBriefCountriesSuggestionsRequestParams,
  GetBriefCountriesSuggestionsResponse,
} from '@app/features/brief/data/models/apiBrief';

interface BriefDataSource {
  getBrief(params: GetBriefRequestParams): Promise<DataState<ApiBriefResponse>>;
  saveBriefProgress(
    params: SaveBriefProgressRequest,
  ): Promise<DataState<SaveBriefProgressResponse>>;
  getBriefProgress(
    params: GetBriefProgressRequestParams,
  ): Promise<DataState<BriefProgressResponse>>;
  getBriefAddressSuggestions(
    params: GetBriefAddressSuggestionsRequestParams,
  ): Promise<DataState<GetBriefAddressSuggestionsResponse>>;
  getBriefCountriesSuggestions(
    params: GetBriefCountriesSuggestionsRequestParams,
  ): Promise<DataState<GetBriefCountriesSuggestionsResponse[]>>;
}

export default BriefDataSource;
