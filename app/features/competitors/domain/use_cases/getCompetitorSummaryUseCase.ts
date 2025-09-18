import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';

import {injectable} from 'inversify';
import {CompetitorsRepository} from '../repositories/competitorsRepository';

import {CompetitorsEntity} from '@app/features/competitors/domain/entities/competitors';

interface Props {
  universalId: string;
}

@injectable()
class GetCompetitorSummaryUseCase
  implements UseCase<DataState<CompetitorsEntity>, Props>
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

  async execute({universalId}: Props): Promise<DataState<CompetitorsEntity>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();

      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      const data = await this.repository.getScoringSummary({
        accessToken,
        universalId,
      });
      return data;
    } catch (error) {
      console.log('error', error);
      return new DataFailed('Error');
    }
  }
}

export default GetCompetitorSummaryUseCase;
