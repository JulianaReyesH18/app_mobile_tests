import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {CommentPlatform} from '@app/features/inbox/domain/entities/CommentPlatform';
import {InboxRepository} from '@app/features/inbox/domain/repositories/inboxRepository';
import {injectable} from 'inversify';

interface GetCommentsPlatformUseCaseParams {
  platform?: string;
  accountId: string;
  page: number;
  pageSize: number;
}

@injectable()
class GetCommentsPlatformUseCase
  implements
    UseCase<DataState<CommentPlatform>, GetCommentsPlatformUseCaseParams>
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
    accountId,
    page,
    pageSize,
  }: GetCommentsPlatformUseCaseParams): Promise<DataState<CommentPlatform>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.getCommentsPlatform({
      platform,
      accessToken,
      accountId,
      page,
      pageSize,
    });
  }
}

export default GetCommentsPlatformUseCase;
