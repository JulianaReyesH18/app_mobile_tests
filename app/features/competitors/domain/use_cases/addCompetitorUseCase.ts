import {injectable} from 'inversify';

import {TYPES, container} from '@app/common/inversify.config';

import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {AddCompetitorResponse} from '../entities/competitors';
import {CompetitorsRepository} from '../repositories/competitorsRepository';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';

interface Props {
  universalId: string;
  competitorUrl: string;
}

@injectable()
class AddCompetitorsUseCase
  implements UseCase<DataState<AddCompetitorResponse>, Props>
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
    competitorUrl,
  }: Props): Promise<DataState<AddCompetitorResponse>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();
      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      const data = await this.repository.addCompetitor({
        accessToken,
        universalId,
        competitorUrl,
      });

      return data;
    } catch (error) {
      console.log('error', error);
      return new DataFailed('Error');
    }
  }
}

export default AddCompetitorsUseCase;
