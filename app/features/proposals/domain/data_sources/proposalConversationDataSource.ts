import {DataState} from '@app/common/resources/DataState';
import {ProposalFeedbackConversationEntity} from '@app/features/proposals/domain/entities/ProposalFeedbackConversation';
import {SelectedMedia} from '../../presentation/screens/conversation/components/PreviewList/types';

interface ProposalConversationDataSource {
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

export interface ProposalsConversationRequestParams {
  accessToken: string;
  proposalId: string;
}
export interface ProposalsToggleConversationRequestParams {
  accessToken: string;
  proposalId: string;
  isBidirectional: boolean;
  addCloseMessage: boolean;
}

export interface ProposalToggleConversationResponse {
  message: string;
}

export interface ProposalsSendMessageRequestParams {
  accessToken: string;
  proposalId: string;
  message: string;
  attachments?: SelectedMedia[];
}

export interface ProposalSendMessageResponse {
  message: string;
}

export type {ProposalConversationDataSource};
