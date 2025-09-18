import {TYPES, container} from '@app/common/inversify.config';
import {DataState} from '@app/common/resources/DataState';
import {
  ProposalConversationDataSource,
  ProposalSendMessageResponse,
  ProposalsConversationRequestParams,
  ProposalsSendMessageRequestParams,
  ProposalsToggleConversationRequestParams,
  ProposalToggleConversationResponse,
} from '@app/features/proposals/domain/data_sources/proposalConversationDataSource';
import {ProposalFeedbackConversationEntity} from '@app/features/proposals/domain/entities/ProposalFeedbackConversation';
import {ProposalConversationRepository} from '@app/features/proposals/domain/repositories/proposalConversationRepository';
import {injectable} from 'inversify';

@injectable()
class ProposalConversationRepositoryImpl
  implements ProposalConversationRepository
{
  private proposalConversationDataSource: ProposalConversationDataSource;

  constructor() {
    this.proposalConversationDataSource =
      container.get<ProposalConversationDataSource>(
        TYPES.ProposalConversationDataSource,
      );
  }

  getConversation(
    params: ProposalsConversationRequestParams,
  ): Promise<DataState<ProposalFeedbackConversationEntity>> {
    return this.proposalConversationDataSource.getConversation(params);
  }

  sendMessage(
    params: ProposalsSendMessageRequestParams,
  ): Promise<DataState<ProposalSendMessageResponse>> {
    return this.proposalConversationDataSource.sendMessage(params);
  }

  toggleConversation(
    params: ProposalsToggleConversationRequestParams,
  ): Promise<DataState<ProposalToggleConversationResponse>> {
    return this.proposalConversationDataSource.toggleConversation(params);
  }
}

export {ProposalConversationRepositoryImpl};
