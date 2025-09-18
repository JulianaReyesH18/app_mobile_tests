import {DataState} from '@app/common/resources/DataState';
import {
  CommentEntity,
  CommentPlatform,
} from '@app/features/inbox/domain/entities/CommentPlatform';
import {
  GetCommentsPlatformUseCaseParams,
  GetSummaryPlatformUseCaseParams,
  SetCommentsPlatformStatusUseCaseParams,
  GetCommentPlatformByIdUseCaseParams,
  SetCommentPlatformUseCaseParams,
  DeleteAccountPlatformUseCaseParams,
} from '@app/features/inbox/domain/data_sources/inboxDataSource';
import {SummaryEntityResponse} from '@app/features/inbox/domain/entities/SummaryPlatform';
import {DeleteAccountPlatformEntityResponse} from '@app/features/inbox/domain/entities/LoginPlatform';

interface InboxRepository {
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

export type {InboxRepository};
