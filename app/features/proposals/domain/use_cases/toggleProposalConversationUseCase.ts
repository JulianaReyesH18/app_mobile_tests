import {container, TYPES} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {ProposalConversationRepository} from '@app/features/proposals/domain/repositories/proposalConversationRepository';
import {ProposalToggleConversationResponse} from '@app/features/proposals/domain/data_sources/proposalConversationDataSource';
import {injectable} from 'inversify';

interface ToggleProposalConversationUseCaseParams {
  proposalId: string;
  isBidirectional: boolean;
  addCloseMessage: boolean;
}

@injectable()
class ToggleProposalConversationUseCase
  implements
    UseCase<
      DataState<ProposalToggleConversationResponse>,
      ToggleProposalConversationUseCaseParams
    >
{
  private repository: ProposalConversationRepository;
  private authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<ProposalConversationRepository>(
      TYPES.ProposalConversationRepository,
    );
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute({
    proposalId,
    isBidirectional,
    addCloseMessage,
  }: ToggleProposalConversationUseCaseParams): Promise<
    DataState<ProposalToggleConversationResponse>
  > {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.toggleConversation({
      accessToken,
      proposalId,
      isBidirectional,
      addCloseMessage,
    });
  }
}

export default ToggleProposalConversationUseCase;
