import {DataState} from '@app/common/resources/DataState';
import {
  CommentEntity,
  CommentPlatform,
  CommentPlatformStatusType,
} from '@app/features/inbox/domain/entities/CommentPlatform';
import {SummaryEntityResponse} from '@app/features/inbox/domain/entities/SummaryPlatform';
import {DeleteAccountPlatformEntityResponse} from '@app/features/inbox/domain/entities/LoginPlatform';

interface InboxDataSource {
  getCommentsPlatform(
    params: GetCommentsPlatformUseCaseParams,
  ): Promise<DataState<CommentPlatform>>;
  getSummaryPlatform(
    params: GetSummaryPlatformUseCaseParams,
  ): Promise<DataState<SummaryEntityResponse>>;
  setCommentPlatformStatus(
    params: SetCommentsPlatformStatusUseCaseParams,
  ): Promise<DataState<CommentEntity>>;
  getCommentPlatformById(
    params: GetCommentPlatformByIdUseCaseParams,
  ): Promise<DataState<CommentEntity>>;
  setCommentPlatform(
    params: SetCommentPlatformUseCaseParams,
  ): Promise<DataState<CommentEntity>>;
  deleteGoogleAccountPlatform(
    params: DeleteAccountPlatformUseCaseParams,
  ): Promise<DataState<DeleteAccountPlatformEntityResponse>>;
  deleteInstagramAccountPlatform(
    params: DeleteAccountPlatformUseCaseParams,
  ): Promise<DataState<DeleteAccountPlatformEntityResponse>>;
}

export interface InboxRequestParams {
  accessToken?: string;
  accountId?: string;
}

export interface DeleteAccountPlatformUseCaseParams
  extends InboxRequestParams {}

export interface GetCommentPlatformByIdUseCaseParams
  extends InboxRequestParams {
  platform_comment_id: string;
  accountId: string;
}

export interface GetCommentsPlatformUseCaseParams extends InboxRequestParams {
  platform?: string;
  page: number;
  pageSize: number;
}

export interface SetCommentsPlatformStatusUseCaseParams
  extends InboxRequestParams {
  platform_comment_id: string;
  status: CommentPlatformStatusType;
  platform: string;
}

export interface SetCommentsPlatformUseCaseParams {
  account_id: string;
  platform_comment_id: string;
  client_reply: string;
  selected_message?: string;
}

export interface SetCommentPlatformUseCaseParams
  extends SetCommentsPlatformUseCaseParams,
    InboxRequestParams {}

export interface GetSummaryPlatformUseCaseParams extends InboxRequestParams {}

export type {InboxDataSource};
