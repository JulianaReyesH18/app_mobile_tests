import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {TYPES, container} from '@app/common/inversify.config';
import {injectable} from 'inversify';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {InboxRepository} from '@app/features/inbox/domain/repositories/inboxRepository';
import {DeleteAccountPlatformUseCaseParams} from '@app/features/inbox/domain/data_sources/inboxDataSource';
import {DeleteAccountPlatformEntityResponse} from '@app/features/inbox/domain/entities/LoginPlatform';

@injectable()
class DeleteInstagramAccountPlatformUseCase
  implements
    UseCase<
      DataState<DeleteAccountPlatformEntityResponse>,
      DeleteAccountPlatformUseCaseParams
    >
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
  }: DeleteAccountPlatformUseCaseParams): Promise<
    DataState<DeleteAccountPlatformEntityResponse>
  > {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.deleteInstagramAccountPlatform({
      accessToken,
      accountId,
    });
  }
}

export default DeleteInstagramAccountPlatformUseCase;
