import {ProposalFeedbackMessageEntity} from '@app/features/proposals/domain/entities/ProposalFeedbackMessage';

export interface ProposalFeedbackConversationEntity {
  uuid: string;
  created_at: string;
  is_bidirectional: boolean;
  messages: ProposalFeedbackMessageEntity[];
}

export interface ApiDeleteFeedbackResponse {
  message: string;
}
