import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {SetCommentsPlatformStatusUseCaseParams} from '@app/features/inbox/domain/data_sources/inboxDataSource';
import {CommentEntity} from '@app/features/inbox/domain/entities/CommentPlatform';
import {InboxRepository} from '@app/features/inbox/domain/repositories/inboxRepository';
import {injectable} from 'inversify';

@injectable()
class SetCommentPlatformStatusUseCase
  implements
    UseCase<DataState<CommentEntity>, SetCommentsPlatformStatusUseCaseParams>
{
  private repository: InboxRepository;
  private authTokenManagementService: AuthTokenManagementService;
  constructor() {
    this.repository = container.get<any>(TYPES.InboxRepository);
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute({
    platform,
    platform_comment_id,
    status,
    accountId,
  }: SetCommentsPlatformStatusUseCaseParams): Promise<
    DataState<CommentEntity>
  > {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.setCommentPlatformStatus({
      accountId,
      platform,
      accessToken,
      platform_comment_id,
      status,
    });
  }
}

export default SetCommentPlatformStatusUseCase;
