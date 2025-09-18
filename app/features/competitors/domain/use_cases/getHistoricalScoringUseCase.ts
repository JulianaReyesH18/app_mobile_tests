import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import HistoricalScoringEntity from '../entities/historicalScoring';
import {CompetitorsRepository} from '../repositories/competitorsRepository';
import {ScoringMetricType} from '@app/features/competitors/domain/entities/historicalScoringRequestParams';

interface Props {
  universalId: string;
  metric: ScoringMetricType;
}

@injectable()
class GetHistoricalScoringUseCase
  implements UseCase<DataState<HistoricalScoringEntity>, Props>
{
  private repository: CompetitorsRepository;
  private authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<CompetitorsRepository>(
      TYPES.CompetitorsRepository,
    );
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute({
    universalId,
    metric,
  }: Props): Promise<DataState<HistoricalScoringEntity>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();

      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      const data = await this.repository.getHistoricalScoring({
        accessToken,
        universalId,
        metric,
      });

      return data;
    } catch (error) {
      console.log('error', error);
      return new DataFailed('Error');
    }
  }
}

export default GetHistoricalScoringUseCase;
