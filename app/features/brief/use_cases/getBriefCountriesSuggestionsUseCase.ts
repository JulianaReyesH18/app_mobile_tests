import {injectable} from 'inversify';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {container, TYPES} from '@app/common/inversify.config';
import {UseCase} from '@app/common/use_cases/use_case';
import {
  GetBriefCountriesSuggestionsRequestParams,
  GetBriefCountriesSuggestionsResponse,
} from '../data/models/apiBrief';
import type BriefRepository from '../domain/repositories/briefRepository';

type GetBriefCountriesSuggestionsUseCaseParams = Omit<
  GetBriefCountriesSuggestionsRequestParams,
  'accessToken'
>;

@injectable()
class GetBriefCountriesSuggestionsUseCase
  implements
    UseCase<
      DataState<GetBriefCountriesSuggestionsResponse[]>,
      GetBriefCountriesSuggestionsUseCaseParams
    >
{
  private readonly repository: BriefRepository;
  private readonly authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<BriefRepository>(TYPES.BriefRepository);
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute(
    params: GetBriefCountriesSuggestionsUseCaseParams,
  ): Promise<DataState<GetBriefCountriesSuggestionsResponse[]>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();

      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      return this.repository.getBriefCountriesSuggestions({
        ...params,
        accessToken,
      });
    } catch (error) {
      return new DataFailed(`Failed to get brief suggestions: ${error}`);
    }
  }
}

export default GetBriefCountriesSuggestionsUseCase;
