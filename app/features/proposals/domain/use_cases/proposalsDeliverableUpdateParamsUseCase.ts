import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {ProposalChangeRequestEntity} from '../entities/ProposalChangeRequest';
import {ProposalRepository} from '../repositories/ProposalRepository';

export interface ProposalsDeliverableUpdateUseCaseParams {
  proposalUuid: string;
  body: Array<{type: string; content: string}>;
}

@injectable()
class ProposalsDeliverableUpdateUseCase
  implements
    UseCase<
      DataState<ProposalChangeRequestEntity>,
      ProposalsDeliverableUpdateUseCaseParams
    >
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
    props: ProposalsDeliverableUpdateUseCaseParams,
  ): Promise<DataState<ProposalChangeRequestEntity>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.updateDeliverable({accessToken, ...props});
  }
}

export default ProposalsDeliverableUpdateUseCase;
