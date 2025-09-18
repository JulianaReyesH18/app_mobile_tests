import {container, TYPES} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {ProposalFeedbackConversationEntity} from '@app/features/proposals/domain/entities/ProposalFeedbackConversation';
import {ProposalConversationRepository} from '@app/features/proposals/domain/repositories/proposalConversationRepository';
import {injectable} from 'inversify';

interface GetProposalConversationUseCaseParams {
  proposalId: string;
}

@injectable()
class GetProposalConversationUseCase
  implements
    UseCase<
      DataState<ProposalFeedbackConversationEntity>,
      GetProposalConversationUseCaseParams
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
  }: GetProposalConversationUseCaseParams): Promise<
    DataState<ProposalFeedbackConversationEntity>
  > {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.getConversation({
      accessToken,
      proposalId,
    });
  }
}

export default GetProposalConversationUseCase;
