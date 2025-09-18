import {DataState} from '@app/common/resources/DataState';
import {ProposalFeedbackInfoEntity} from '@app/features/proposals/domain/entities/ProposalFeedbackInfo';
import {
  ConfigureProposalParams,
  PostponeProposalRequestParams,
  ProposalsDeliverableUpdateParams,
  ProposalsRequestChangesParams,
  ProposalsUpdateStatusRequestParams,
  GetPendingProposalsCountParams,
  GetPendingProposalsFeedbackCountParams,
  ProposalFeedbackInfoRequestParams,
} from '../data_sources/ProposalsDataSource';
import {APIProposals, ProposalEntity} from '../entities/Proposal';
import {ProposalChangeRequestEntity} from '../entities/ProposalChangeRequest';
import {ProposalConfigurationEntity} from '../entities/ProposalConfigurationEntity';
import {ProposalStateUpdateEntity} from '../entities/ProposalStateUpdate';
import {ProposalDiscardedEntity} from '../entities/ProposalDiscarded';
import {ProposalCount} from '@app/features/proposals/domain/entities/ProposalCount';
import {PendingFeedbackCount} from '@app/features/proposals/domain/entities/PendingFeedbackCount';
import {ApiDeleteFeedbackResponse} from '../entities/ProposalFeedbackConversation';

interface ProposalRepository {
  updateStatus(
    params: ProposalsUpdateStatusRequestParams,
  ): Promise<DataState<ProposalStateUpdateEntity>>;
  requestChange(
    params: ProposalsRequestChangesParams,
  ): Promise<DataState<ProposalChangeRequestEntity>>;
  deleteFeedback(
    params: ProposalFeedbackInfoRequestParams,
  ): Promise<DataState<ApiDeleteFeedbackResponse>>;
  configureProposal(
    params: ConfigureProposalParams,
  ): Promise<DataState<ProposalConfigurationEntity>>;
  getProposals(
    accountId: string,
    accessToken: string,
    page?: number,
    size?: number,
  ): Promise<DataState<ProposalEntity[] | APIProposals>>;
  getFeedbackInfo({
    accessToken,
    proposalId,
  }: {
    accessToken: string;
    proposalId: string;
  }): Promise<DataState<ProposalFeedbackInfoEntity>>;
  updateDeliverable(
    params: ProposalsDeliverableUpdateParams,
  ): Promise<DataState<ProposalChangeRequestEntity>>;
  getProposalById(
    proposalUuid: string,
    accessToken: string,
  ): Promise<DataState<ProposalEntity>>;
  discardProposal(
    proposalId: string,
    accessToken: string,
  ): Promise<DataState<ProposalDiscardedEntity>>;
  revertProposal(
    proposalId: string,
    accessToken: string,
  ): Promise<DataState<any>>;
  postponeProposal(
    params: PostponeProposalRequestParams,
  ): Promise<DataState<any>>;
  getPendingProposalsCount(
    params: GetPendingProposalsCountParams,
  ): Promise<DataState<ProposalCount>>;
  getPendingProposalsFeedbackCount(
    params: GetPendingProposalsFeedbackCountParams,
  ): Promise<DataState<PendingFeedbackCount>>;
}

export type {ProposalRepository};
