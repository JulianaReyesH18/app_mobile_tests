import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {TYPES, container} from '@app/common/inversify.config';
import {injectable} from 'inversify';
import {ProposalRepository} from '@app/features/proposals/domain/repositories/ProposalRepository';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {ProposalDiscardedEntity} from '../entities/ProposalDiscarded';

export interface DeclineProposalUseCaseParams {
  proposalId: string;
}

@injectable()
class DeclineProposalUseCase
  implements
    UseCase<DataState<ProposalDiscardedEntity>, DeclineProposalUseCaseParams>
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

  async execute({
    proposalId,
  }: DeclineProposalUseCaseParams): Promise<
    DataState<ProposalDiscardedEntity>
  > {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.discardProposal(proposalId, accessToken);
  }
}

export default DeclineProposalUseCase;
