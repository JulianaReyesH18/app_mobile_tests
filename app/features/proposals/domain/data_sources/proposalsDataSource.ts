import {DataState} from '@app/common/resources/DataState';
import {ProposalFeedbackInfoEntity} from '@app/features/proposals/domain/entities/ProposalFeedbackInfo';
import {ProposalStateUpdateEntity} from '@app/features/proposals/domain/entities/ProposalStateUpdate';
import {
  APIProposals,
  ProposalEntity,
  ProposalState,
} from '../entities/Proposal';
import {ProposalChangeRequestEntity} from '../entities/ProposalChangeRequest';
import {ProposalConfigurationEntity} from '../entities/ProposalConfigurationEntity';
import {APISingleProposal} from '../../data/models/apiSingleProposal';
import {ProposalDiscardedEntity} from '../entities/ProposalDiscarded';
import {ProposalCount} from '@app/features/proposals/domain/entities/ProposalCount';
import {PendingFeedbackCount} from '@app/features/proposals/domain/entities/PendingFeedbackCount';
import {ApiDeleteFeedbackResponse} from '../entities/ProposalFeedbackConversation';

interface ProposalsDataSource {
  updateStatus(
    params: ProposalsUpdateStatusRequestParams,
  ): Promise<DataState<ProposalStateUpdateEntity>>;
  requestChange(
    params: ProposalsRequestChangesParams,
  ): Promise<DataState<ProposalChangeRequestEntity>>;
  deleteFeedback(
    params: ProposalFeedbackInfoRequestParams,
  ): Promise<DataState<ApiDeleteFeedbackResponse>>;
  getProposals(
    accountId: string,
    accessToken: string,
    page?: number,
    size?: number,
  ): Promise<DataState<ProposalEntity[] | APIProposals>>;
  getFeedbackInfo(
    params: ProposalFeedbackInfoRequestParams,
  ): Promise<DataState<ProposalFeedbackInfoEntity>>;
  configureProposal(
    params: ConfigureProposalParams,
  ): Promise<DataState<ProposalConfigurationEntity>>;
  updateDeliverable(
    params: ProposalsDeliverableUpdateParams,
  ): Promise<DataState<ProposalChangeRequestEntity>>;
  getProposalById(
    proposalUuid: string,
    accessToken: string,
  ): Promise<DataState<APISingleProposal>>;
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

export interface ProposalsUpdateStatusRequestParams {
  accessToken: string;
  proposalId: string;
  targetState: keyof typeof ProposalState;
}

export interface ProposalsRequestChangesParams<T = any> {
  accessToken: string;
  proposalUuid: string;
  imageBase64?: string;
  textualDescription?: string;
  additionalContent?: T;
}

export interface ProposalAdditionalContentUpdate<T> {
  type: string;
  content: T;
}

export interface ProposalFeedbackInfoRequestParams {
  accessToken: string;
  proposalId: string;
}

export interface ConfigureProposalParams {
  accessToken: string;
  releaseDate: string;
  proposalUuid: string;
}

export interface ProposalsDeliverableUpdateParams {
  accessToken: string;
  proposalUuid: string;
  body: Array<{type: string; content: string}>;
}

export interface PostponeProposalRequestParams {
  proposalId: string;
  accessToken: string;
  daysToPostpone: number;
}

export interface GetPendingProposalsCountParams {
  accessToken: string;
  accountId: string;
}

export interface GetPendingProposalsFeedbackCountParams {
  accessToken: string;
  accountId: string;
}

export type {ProposalsDataSource};
