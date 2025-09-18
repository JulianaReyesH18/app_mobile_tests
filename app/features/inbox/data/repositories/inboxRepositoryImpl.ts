import {injectable} from 'inversify';
import {
  DeleteAccountPlatformUseCaseParams,
  GetCommentPlatformByIdUseCaseParams,
  GetCommentsPlatformUseCaseParams,
  GetSummaryPlatformUseCaseParams,
  InboxDataSource,
  SetCommentPlatformUseCaseParams,
  SetCommentsPlatformStatusUseCaseParams,
} from '@app/features/inbox/domain/data_sources/inboxDataSource';
import {container, TYPES} from '@app/common/inversify.config';
import {InboxRepository} from '@app/features/inbox/domain/repositories/inboxRepository';
import {DataState} from '@app/common/resources/DataState';
import {
  CommentEntity,
  CommentPlatform,
} from '@app/features/inbox/domain/entities/CommentPlatform';
import {SummaryEntityResponse} from '@app/features/inbox/domain/entities/SummaryPlatform';
import {DeleteAccountPlatformEntityResponse} from '@app/features/inbox/domain/entities/LoginPlatform';

@injectable()
class InboxRepositoryImpl implements InboxRepository {
  private inboxDataSource: InboxDataSource;

  constructor() {
    this.inboxDataSource = container.get<InboxDataSource>(
      TYPES.InboxDataSource,
    );
  }
  getSummaryPlatform(
    params: GetSummaryPlatformUseCaseParams,
  ): Promise<DataState<SummaryEntityResponse>> {
    return this.inboxDataSource.getSummaryPlatform(params);
  }
  getCommentsPlatform(
    params: GetCommentsPlatformUseCaseParams,
  ): Promise<DataState<CommentPlatform>> {
    return this.inboxDataSource.getCommentsPlatform(params);
  }
  setCommentPlatformStatus(
    params: SetCommentsPlatformStatusUseCaseParams,
  ): Promise<DataState<CommentEntity>> {
    return this.inboxDataSource.setCommentPlatformStatus(params);
  }
  getCommentPlatformById(
    params: GetCommentPlatformByIdUseCaseParams,
  ): Promise<DataState<CommentEntity>> {
    return this.inboxDataSource.getCommentPlatformById(params);
  }
  setCommentPlatform(
    params: SetCommentPlatformUseCaseParams,
  ): Promise<DataState<CommentEntity>> {
    return this.inboxDataSource.setCommentPlatform(params);
  }
  deleteGoogleAccountPlatform(
    params: DeleteAccountPlatformUseCaseParams,
  ): Promise<DataState<DeleteAccountPlatformEntityResponse>> {
    return this.inboxDataSource.deleteGoogleAccountPlatform(params);
  }
  deleteInstagramAccountPlatform(
    params: DeleteAccountPlatformUseCaseParams,
  ): Promise<DataState<DeleteAccountPlatformEntityResponse>> {
    return this.inboxDataSource.deleteInstagramAccountPlatform(params);
  }
}

export {InboxRepositoryImpl};
