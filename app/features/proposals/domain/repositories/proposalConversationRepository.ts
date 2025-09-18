import {DataState} from '@app/common/resources/DataState';
import {
  ProposalsConversationRequestParams,
  ProposalsSendMessageRequestParams,
  ProposalSendMessageResponse,
  ProposalsToggleConversationRequestParams,
  ProposalToggleConversationResponse,
} from '@app/features/proposals/domain/data_sources/proposalConversationDataSource';
import {ProposalFeedbackConversationEntity} from '@app/features/proposals/domain/entities/ProposalFeedbackConversation';

interface ProposalConversationRepository {
  getConversation(
    params: ProposalsConversationRequestParams,
  ): Promise<DataState<ProposalFeedbackConversationEntity>>;
  sendMessage(
    params: ProposalsSendMessageRequestParams,
  ): Promise<DataState<ProposalSendMessageResponse>>;
  toggleConversation(
    params: ProposalsToggleConversationRequestParams,
  ): Promise<DataState<ProposalToggleConversationResponse>>;
}

export type {ProposalConversationRepository};
