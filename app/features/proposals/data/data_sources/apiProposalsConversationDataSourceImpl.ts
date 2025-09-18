import {
  ApiResponseErrors,
  PRODLINE_SERVICE_URL,
} from '@app/common/constants/apiConstants';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import FormDataUtil from '@app/common/utils/FormDataUtil';
import {
  ProposalConversationDataSource,
  ProposalSendMessageResponse,
  ProposalsConversationRequestParams,
  ProposalsSendMessageRequestParams,
  ProposalsToggleConversationRequestParams,
  ProposalToggleConversationResponse,
} from '@app/features/proposals/domain/data_sources/proposalConversationDataSource';
import {ProposalFeedbackConversationEntity} from '@app/features/proposals/domain/entities/ProposalFeedbackConversation';
import {injectable} from 'inversify';

const proposalHttpHandler = new HttpRequestHandler(PRODLINE_SERVICE_URL);

@injectable()
class ApiProposalsConversationDataSourceImpl
  implements ProposalConversationDataSource
{
  async getConversation({
    accessToken,
    proposalId,
  }: ProposalsConversationRequestParams): Promise<
    DataState<ProposalFeedbackConversationEntity>
  > {
    try {
      return await proposalHttpHandler.get<ProposalFeedbackConversationEntity>(
        `/task-management/proposals/${proposalId}/feedback-conversation`,
        accessToken,
      );
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }

  async sendMessage({
    accessToken,
    message,
    proposalId,
    attachments,
  }: ProposalsSendMessageRequestParams): Promise<
    DataState<ProposalSendMessageResponse>
  > {
    try {
      const formData = FormDataUtil.buildFormData({
        attachments,
        message,
      });

      return await proposalHttpHandler.post<ProposalSendMessageResponse>(
        formData,
        `/task-management/proposals/${proposalId}/feedback-conversation/messages`,
        accessToken,
        {
          'Content-Type': 'multipart/form-data',
        },
      );
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }

  async toggleConversation({
    accessToken,
    proposalId,
    isBidirectional,
    addCloseMessage,
  }: ProposalsToggleConversationRequestParams): Promise<
    DataState<ProposalToggleConversationResponse>
  > {
    try {
      return await proposalHttpHandler.patch<ProposalToggleConversationResponse>(
        {
          requestBody: {
            is_bidirectional: isBidirectional,
            add_close_message: addCloseMessage,
          },
          endpoint: `/task-management/proposals/${proposalId}/feedback-conversation`,
          accessToken,
        },
      );
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }
}

export {ApiProposalsConversationDataSourceImpl};
