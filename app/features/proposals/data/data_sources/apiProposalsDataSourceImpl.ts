import {
  ApiResponseErrors,
  PRODLINE_SERVICE_URL,
} from '@app/common/constants/apiConstants';
import {
  DataFailed,
  DataState,
  DataSuccess,
} from '@app/common/resources/DataState';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import {ApiProposalStatusUpdate} from '@app/features/proposals/data/models/ApiProposalStatusUpdate';
import {
  ConfigureProposalParams,
  GetPendingProposalsCountParams,
  GetPendingProposalsFeedbackCountParams,
  PostponeProposalRequestParams,
  ProposalFeedbackInfoRequestParams,
  ProposalsDataSource,
  ProposalsDeliverableUpdateParams,
  ProposalsRequestChangesParams,
  ProposalsUpdateStatusRequestParams,
} from '@app/features/proposals/domain/data_sources/ProposalsDataSource';
import {ProposalStateUpdateEntity} from '@app/features/proposals/domain/entities/ProposalStateUpdate';
import {injectable} from 'inversify';
import {APIProposals, ProposalEntity} from '../../domain/entities/Proposal';
import {ProposalChangeRequestEntity} from '../../domain/entities/ProposalChangeRequest';
import {ProposalConfigurationEntity} from '../../domain/entities/ProposalConfigurationEntity';
import {ProposalDiscardedEntity} from '../../domain/entities/ProposalDiscarded';
import {ProposalFeedbackInfoEntity} from '../../domain/entities/ProposalFeedbackInfo';
import {APISingleProposal} from '../models/apiSingleProposal';
import {ProposalCount} from '@app/features/proposals/domain/entities/ProposalCount';
import {PendingFeedbackCount} from '@app/features/proposals/domain/entities/PendingFeedbackCount';
import FetchUtils from '@app/common/utils/FetchUtils.ts';
import {ApiDeleteFeedbackResponse} from '../../domain/entities/ProposalFeedbackConversation';

const proposalHttpHandler = new HttpRequestHandler(PRODLINE_SERVICE_URL);

@injectable()
class ApiProposalsDataSourceImpl implements ProposalsDataSource {
  async revertProposal(
    proposalId: string,
    accessToken: string,
  ): Promise<DataState<any>> {
    return await proposalHttpHandler.patch<any>({
      requestBody: {},
      endpoint: `/task-management/proposals/${proposalId}/interaction?action=revert`,
      accessToken: accessToken,
    });
  }

  async discardProposal(
    proposalId: string,
    accessToken: string,
  ): Promise<DataState<ProposalDiscardedEntity>> {
    return await proposalHttpHandler.post<ProposalDiscardedEntity>(
      {},
      `/task-management/proposals/${proposalId}/discard`,
      accessToken,
    );
  }

  async updateStatus({
    accessToken,
    proposalId,
    targetState,
  }: ProposalsUpdateStatusRequestParams): Promise<
    DataState<ProposalStateUpdateEntity>
  > {
    try {
      const response = await proposalHttpHandler.patch<ApiProposalStatusUpdate>(
        {
          requestBody: {},
          endpoint: `/task/task-management/tasks/${proposalId}?move_to=${targetState}`,
          accessToken: accessToken,
        },
      );
      if (response instanceof DataSuccess) {
        const apiResponse: ApiProposalStatusUpdate = response.data;
        const updatedStateProposalEntity = {
          id: apiResponse.uuid,
          state: apiResponse.state,
          updatedAt: apiResponse.updated_at,
        };

        return new DataSuccess(updatedStateProposalEntity);
      }
      return response;
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }

  async getProposals(
    accountId: string,
    accessToken: string,
    page?: number,
    size?: number,
  ): Promise<DataState<ProposalEntity[] | APIProposals>> {
    const queryParams = FetchUtils.buildQueryParams({
      page,
      size,
    });

    return await proposalHttpHandler.get<ProposalEntity[] | APIProposals>(
      `/task-management/accounts/${accountId}/proposals?${queryParams}`,
      accessToken,
    );
  }

  async requestChange({
    proposalUuid,
    accessToken,
    imageBase64,
    textualDescription,
    additionalContent,
  }: ProposalsRequestChangesParams): Promise<
    DataState<ProposalChangeRequestEntity>
  > {
    const bodyArray = [];

    if (textualDescription) {
      bodyArray.push({
        type: 'text',
        content: textualDescription,
      });
    }

    if (imageBase64) {
      bodyArray.push({
        type: 'img',
        content: `data:image/png;base64,${imageBase64}`,
      });
    }

    if (additionalContent) {
      bodyArray.push(additionalContent);
    }

    const response =
      await proposalHttpHandler.post<ProposalChangeRequestEntity>(
        bodyArray,
        `/tasks/${proposalUuid}/feedback`,
        accessToken,
      );

    return response;
  }

  async deleteFeedback({
    accessToken,
    proposalId,
  }: ProposalFeedbackInfoRequestParams) {
    const response =
      await proposalHttpHandler.delete<ApiDeleteFeedbackResponse>({
        endpoint: `/tasks/${proposalId}/feedback`,
        accessToken,
      });
    return response;
  }

  async getFeedbackInfo({
    accessToken,
    proposalId,
  }: ProposalFeedbackInfoRequestParams) {
    const response = await proposalHttpHandler.get<ProposalFeedbackInfoEntity>(
      `/tasks/${proposalId}/feedback/detail`,
      accessToken,
    );

    return response;
  }

  async configureProposal({
    accessToken,
    releaseDate,
    proposalUuid,
  }: ConfigureProposalParams): Promise<DataState<ProposalConfigurationEntity>> {
    const response =
      await proposalHttpHandler.patch<ProposalConfigurationEntity>({
        requestBody: {release_date: releaseDate},
        endpoint: `/task-management/tasks/${proposalUuid}/deliverable`,
        accessToken,
      });
    return response;
  }

  async updateDeliverable({
    proposalUuid,
    accessToken,
    body,
  }: ProposalsDeliverableUpdateParams): Promise<
    DataState<ProposalChangeRequestEntity>
  > {
    const response = await proposalHttpHandler.put<ProposalChangeRequestEntity>(
      {
        requestBody: body,
        endpoint: `/task-management/tasks/${proposalUuid}/deliverable`,
        accessToken: accessToken,
      },
    );
    return response;
  }

  async getProposalById(
    proposalUuid: string,
    accessToken: string,
  ): Promise<DataState<APISingleProposal>> {
    const response = await proposalHttpHandler.get<APISingleProposal>(
      `/task-management/proposals/${proposalUuid}`,
      accessToken,
    );
    return response;
  }

  async postponeProposal({
    proposalId,
    accessToken,
    daysToPostpone,
  }: PostponeProposalRequestParams): Promise<DataState<APISingleProposal>> {
    const response = await proposalHttpHandler.patch<APISingleProposal>({
      requestBody: {postponed_in_days: daysToPostpone},
      endpoint: `/task-management/proposals/${proposalId}/visibility`,
      accessToken: accessToken,
    });
    return response;
  }

  async getPendingProposalsCount({
    accessToken,
    accountId,
  }: GetPendingProposalsCountParams): Promise<DataState<ProposalCount>> {
    const response = await proposalHttpHandler.get<ProposalCount>(
      `/task-management/accounts/${accountId}/proposals/count`,
      accessToken,
    );
    return response;
  }

  async getPendingProposalsFeedbackCount({
    accessToken,
    accountId,
  }: GetPendingProposalsFeedbackCountParams): Promise<
    DataState<PendingFeedbackCount>
  > {
    const response = await proposalHttpHandler.get<ProposalCount>(
      `/task-management/accounts/${accountId}/proposals/feedback/count`,
      accessToken,
    );

    return response;
  }
}

export {ApiProposalsDataSourceImpl};
