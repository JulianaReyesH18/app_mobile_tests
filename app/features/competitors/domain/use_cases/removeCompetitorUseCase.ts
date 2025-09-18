import {injectable} from 'inversify';

import {TYPES, container} from '@app/common/inversify.config';

import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {RemoveCompetitorResponse} from '../entities/competitors';
import {CompetitorsRepository} from '../repositories/competitorsRepository';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';

interface Props {
  universalId: string;
  competitorId: string;
}

@injectable()
class RemoveCompetitorsUseCase
  implements UseCase<DataState<RemoveCompetitorResponse>, Props>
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
    competitorId,
  }: Props): Promise<DataState<RemoveCompetitorResponse>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();
      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      const data = await this.repository.removeCompetitor({
        accessToken,
        universalId,
        competitorId,
      });

      return data;
    } catch (error) {
      console.log('error', error);
      return new DataFailed('Error');
    }
  }
}

export default RemoveCompetitorsUseCase;
