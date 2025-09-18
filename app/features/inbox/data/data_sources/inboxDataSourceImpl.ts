import {INBOX_MANAGER_SERVICE_URL} from '@app/common/constants/apiConstants';
import {DataState} from '@app/common/resources/DataState';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import {injectable} from 'inversify';
import {
  CommentEntity,
  CommentPlatform,
} from '@app/features/inbox/domain/entities/CommentPlatform';
import {
  GetCommentPlatformByIdUseCaseParams,
  GetCommentsPlatformUseCaseParams,
  GetSummaryPlatformUseCaseParams,
  InboxDataSource,
  SetCommentsPlatformStatusUseCaseParams,
  SetCommentPlatformUseCaseParams,
  DeleteAccountPlatformUseCaseParams,
} from '@app/features/inbox/domain/data_sources/inboxDataSource';
import {SummaryEntityResponse} from '@app/features/inbox/domain/entities/SummaryPlatform';
import {DeleteAccountPlatformEntityResponse} from '@app/features/inbox/domain/entities/LoginPlatform';

const inboxHttpHandler = new HttpRequestHandler(INBOX_MANAGER_SERVICE_URL);

@injectable()
class InboxDataSourceImpl implements InboxDataSource {
  async deleteGoogleAccountPlatform({
    accessToken,
    accountId,
  }: DeleteAccountPlatformUseCaseParams): Promise<
    DataState<DeleteAccountPlatformEntityResponse>
  > {
    return await inboxHttpHandler.delete<DeleteAccountPlatformEntityResponse>({
      endpoint: `/google-integrator/revoke_account/${accountId}`,
      accessToken: accessToken,
    });
  }

  async deleteInstagramAccountPlatform({
    accessToken,
    accountId,
  }: DeleteAccountPlatformUseCaseParams): Promise<
    DataState<DeleteAccountPlatformEntityResponse>
  > {
    return await inboxHttpHandler.delete<DeleteAccountPlatformEntityResponse>({
      endpoint: `/meta-integrator/instagram/auth/revoke/${accountId}`,
      accessToken: accessToken,
    });
  }

  async getSummaryPlatform({
    accessToken,
    accountId,
  }: GetSummaryPlatformUseCaseParams): Promise<
    DataState<SummaryEntityResponse>
  > {
    return await inboxHttpHandler.get<SummaryEntityResponse>(
      `/social-sync/${accountId}/summary`,
      accessToken,
    );
  }
  async getCommentsPlatform({
    accessToken,
    accountId,
    platform,
    page,
    pageSize,
  }: GetCommentsPlatformUseCaseParams): Promise<DataState<CommentPlatform>> {
    const searchParamsObj: Record<string, string> = {
      page: page?.toString(),
      page_size: pageSize?.toString(),
    };

    if (platform) {
      searchParamsObj.platform = platform.toUpperCase();
    }

    const searchParams = new URLSearchParams(searchParamsObj).toString();

    return await inboxHttpHandler.get<CommentPlatform>(
      `/social-sync/accounts/${accountId}/comments/?${searchParams}`,
      accessToken,
    );
  }

  async setCommentPlatformStatus({
    accessToken,
    accountId,
    platform_comment_id,
    status,
    platform,
  }: SetCommentsPlatformStatusUseCaseParams): Promise<
    DataState<CommentEntity>
  > {
    return await inboxHttpHandler.patch<CommentEntity>({
      requestBody: {
        account_id: accountId,
        platform_comment_id: platform_comment_id,
        status: status,
        platform: platform,
      },
      endpoint: `/social-sync/accounts/comments/status`,
      accessToken: accessToken,
    });
  }

  async getCommentPlatformById({
    accessToken,
    accountId,
    platform_comment_id,
  }: GetCommentPlatformByIdUseCaseParams): Promise<DataState<CommentEntity>> {
    return await inboxHttpHandler.get<CommentEntity>(
      `/social-sync/accounts/${accountId}/comments/${platform_comment_id}`,
      accessToken,
    );
  }

  async setCommentPlatform({
    accessToken,
    account_id,
    platform_comment_id,
    client_reply,
    selected_message,
  }: SetCommentPlatformUseCaseParams): Promise<DataState<CommentEntity>> {
    return await inboxHttpHandler.patch<CommentEntity>({
      requestBody: {
        account_id: account_id,
        platform_comment_id: platform_comment_id,
        client_reply: client_reply,
        selected_message: selected_message,
      },
      endpoint: `/social-sync/accounts/comments/store/response`,
      accessToken: accessToken,
    });
  }
}

export {InboxDataSourceImpl};
