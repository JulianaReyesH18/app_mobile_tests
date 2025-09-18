import {container, TYPES} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {ProposalSendMessageResponse} from '@app/features/proposals/domain/data_sources/proposalConversationDataSource';
import {ProposalConversationRepository} from '@app/features/proposals/domain/repositories/proposalConversationRepository';
import {injectable} from 'inversify';
import {SelectedMedia} from '../../presentation/screens/conversation/components/PreviewList/types';

interface SendProposalMessageUseCaseParams {
  message: string;
  proposalId: string;
  attachments?: SelectedMedia[];
}

@injectable()
class SendProposalMessageUseCase
  implements
    UseCase<
      DataState<ProposalSendMessageResponse>,
      SendProposalMessageUseCaseParams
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

  async execute(
    params: SendProposalMessageUseCaseParams,
  ): Promise<DataState<ProposalSendMessageResponse>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.sendMessage({
      accessToken,
      message: params.message,
      proposalId: params.proposalId,
      attachments: params.attachments,
    });
  }
}

export default SendProposalMessageUseCase;
