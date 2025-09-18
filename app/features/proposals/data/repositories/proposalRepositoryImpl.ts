import {TYPES, container} from '@app/common/inversify.config';
import {
  DataFailed,
  DataState,
  DataSuccess,
} from '@app/common/resources/DataState';
import {ProposalFeedbackInfoEntity} from '@app/features/proposals/domain/entities/ProposalFeedbackInfo';
import {injectable} from 'inversify';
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
} from '../../domain/data_sources/ProposalsDataSource';
import {APIProposals, ProposalEntity} from '../../domain/entities/Proposal';
import {ProposalChangeRequestEntity} from '../../domain/entities/ProposalChangeRequest';
import {ProposalConfigurationEntity} from '../../domain/entities/ProposalConfigurationEntity';
import {ProposalDiscardedEntity} from '../../domain/entities/ProposalDiscarded';
import {ProposalStateUpdateEntity} from '../../domain/entities/ProposalStateUpdate';
import {ProposalRepository} from '../../domain/repositories/ProposalRepository';
import {APIAttachment, APIFeedback} from '../models/apiSingleProposal';
import {ProposalCount} from '@app/features/proposals/domain/entities/ProposalCount';
import {PendingFeedbackCount} from '@app/features/proposals/domain/entities/PendingFeedbackCount';
import {ApiDeleteFeedbackResponse} from '../../domain/entities/ProposalFeedbackConversation';

@injectable()
class ProposalRepositoryImpl implements ProposalRepository {
  private proposalDataSource: ProposalsDataSource;

  constructor() {
    this.proposalDataSource = container.get<ProposalsDataSource>(
      TYPES.ProposalsDataSource,
    );
  }
  revertProposal(
    proposalId: string,
    accessToken: string,
  ): Promise<DataState<any>> {
    return this.proposalDataSource.revertProposal(proposalId, accessToken);
  }

  discardProposal(
    proposalId: string,
    accessToken: string,
  ): Promise<DataState<ProposalDiscardedEntity>> {
    return this.proposalDataSource.discardProposal(proposalId, accessToken);
  }

  async getProposalById(
    proposalUuid: string,
    accessToken: string,
  ): Promise<DataState<ProposalEntity>> {
    let result = await this.proposalDataSource.getProposalById(
      proposalUuid,
      accessToken,
    );

    if (result instanceof DataSuccess) {
      let data: ProposalEntity = {
        name: result.data.name,
        mode: result.data.mode,
        platform: result.data.platform,
        created_at: result.data.created_at,
        uuid: result.data.uuid,
        type: result.data.type,
        task_state: result.data.task_state,
        product_category: result.data.product_category,
        is_premium: result.data.is_premium,
        product_enable_ai_agent: result.data.product_enable_ai_agent,
        release_date: result.data.release_date,
        delivery_date: result.data.delivery_date,
        responsible: {
          name: result.data.responsible.name,
          avatar: result.data.responsible.avatar,
          uuid: result.data.responsible.uuid,
        },
        attachments: result.data.deliverable.map(
          (attachment: APIAttachment) => {
            return {
              content: attachment.content,
              type: attachment.type,
            };
          },
        ),
        feedbacks: result.data.feedbacks.map((feedback: APIFeedback) => {
          return {
            uuid: feedback.uuid,
            created_at: feedback.created_at,
            user_uuid: feedback.user_uuid,
            content: feedback.content,
            attachments: feedback.attachments.map(attachment => {
              return {
                content: attachment.content,
                type: attachment.type,
              };
            }),
          };
        }),
      };

      return new DataSuccess(data);
    }
    return new DataFailed(result.error!);
  }

  getProposals(
    accountId: string,
    accessToken: string,
    page?: number,
    size?: number,
  ): Promise<DataState<ProposalEntity[] | APIProposals>> {
    return this.proposalDataSource.getProposals(
      accountId,
      accessToken,
      page,
      size,
    );
  }

  updateStatus(
    params: ProposalsUpdateStatusRequestParams,
  ): Promise<DataState<ProposalStateUpdateEntity>> {
    return this.proposalDataSource.updateStatus(params);
  }

  requestChange(
    params: ProposalsRequestChangesParams,
  ): Promise<DataState<ProposalChangeRequestEntity>> {
    return this.proposalDataSource.requestChange(params);
  }

  deleteFeedback(
    params: ProposalFeedbackInfoRequestParams,
  ): Promise<DataState<ApiDeleteFeedbackResponse>> {
    return this.proposalDataSource.deleteFeedback(params);
  }

  getFeedbackInfo({
    accessToken,
    proposalId,
  }: {
    accessToken: string;
    proposalId: string;
  }): Promise<DataState<ProposalFeedbackInfoEntity>> {
    return this.proposalDataSource.getFeedbackInfo({accessToken, proposalId});
  }

  configureProposal(
    params: ConfigureProposalParams,
  ): Promise<DataState<ProposalConfigurationEntity>> {
    return this.proposalDataSource.configureProposal(params);
  }

  updateDeliverable(
    params: ProposalsDeliverableUpdateParams,
  ): Promise<DataState<ProposalChangeRequestEntity>> {
    return this.proposalDataSource.updateDeliverable(params);
  }

  postponeProposal(
    params: PostponeProposalRequestParams,
  ): Promise<DataState<any>> {
    return this.proposalDataSource.postponeProposal(params);
  }

  getPendingProposalsCount(
    params: GetPendingProposalsCountParams,
  ): Promise<DataState<ProposalCount>> {
    return this.proposalDataSource.getPendingProposalsCount(params);
  }

  getPendingProposalsFeedbackCount(
    params: GetPendingProposalsFeedbackCountParams,
  ): Promise<DataState<PendingFeedbackCount>> {
    return this.proposalDataSource.getPendingProposalsFeedbackCount(params);
  }
}

export {ProposalRepositoryImpl};
