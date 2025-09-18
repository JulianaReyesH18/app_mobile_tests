import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {TYPES, container} from '@app/common/inversify.config';
import {injectable} from 'inversify';
import {CommentEntity} from '@app/features/inbox/domain/entities/CommentPlatform';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {InboxRepository} from '@app/features/inbox/domain/repositories/inboxRepository';
import {GetCommentPlatformByIdUseCaseParams} from '@app/features/inbox/domain/data_sources/inboxDataSource';

@injectable()
class GetCommentPlatformByIdUseCase
  implements
    UseCase<DataState<CommentEntity>, GetCommentPlatformByIdUseCaseParams>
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
    accountId,
    platform_comment_id,
  }: GetCommentPlatformByIdUseCaseParams): Promise<DataState<CommentEntity>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.getCommentPlatformById({
      accessToken,
      accountId,
      platform_comment_id,
    });
  }
}

export default GetCommentPlatformByIdUseCase;
