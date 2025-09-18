import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {ProposalRepository} from '../repositories/ProposalRepository';
import {TYPES, container} from '@app/common/inversify.config';
import {injectable} from 'inversify';
import {ConfigureProposalParams} from '../data_sources/proposalsDataSource';
import {ProposalConfigurationEntity} from '../entities/ProposalConfigurationEntity';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';

export interface ConfigureProposalUseCaseParams {
  releaseDate: string;
  proposalUuid: string;
}

@injectable()
class ConfigureProposalUseCase
  implements
    UseCase<DataState<ProposalConfigurationEntity>, ConfigureProposalParams>
{
  private repository: ProposalRepository;
  private authTokenManagementService: AuthTokenManagementService;
  constructor() {
    this.repository = container.get<ProposalRepository>(
      TYPES.ProposalRepository,
    );
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute(
    props: ConfigureProposalUseCaseParams,
  ): Promise<DataState<ProposalConfigurationEntity>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }
    return this.repository.configureProposal({accessToken, ...props});
  }
}

export default ConfigureProposalUseCase;
