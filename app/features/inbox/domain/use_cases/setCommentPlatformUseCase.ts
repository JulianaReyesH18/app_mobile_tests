import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {CommentEntity} from '@app/features/inbox/domain/entities/CommentPlatform';
import {InboxRepository} from '@app/features/inbox/domain/repositories/inboxRepository';
import {injectable} from 'inversify';
import {SetCommentsPlatformUseCaseParams} from '../data_sources/inboxDataSource';

@injectable()
class SetCommentPlatformUseCase
  implements
    UseCase<DataState<CommentEntity>, SetCommentsPlatformUseCaseParams>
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
    account_id,
    platform_comment_id,
    client_reply,
    selected_message,
  }: SetCommentsPlatformUseCaseParams): Promise<DataState<CommentEntity>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.setCommentPlatform({
      accessToken,
      account_id,
      platform_comment_id,
      client_reply,
      selected_message,
    });
  }
}

export default SetCommentPlatformUseCase;
