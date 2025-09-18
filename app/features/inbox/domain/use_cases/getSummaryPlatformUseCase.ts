import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {SummaryEntityResponse} from '@app/features/inbox/domain/entities/SummaryPlatform';
import {InboxRepository} from '@app/features/inbox/domain/repositories/inboxRepository';
import {injectable} from 'inversify';

interface GetSummaryPlatformUseCaseParams {
  accountId: string;
}

@injectable()
class GetSummaryPlatformUseCase
  implements
    UseCase<DataState<SummaryEntityResponse>, GetSummaryPlatformUseCaseParams>
{
  private repository: InboxRepository;
  private authTokenManagementService: AuthTokenManagementService;
  constructor() {
    this.repository = container.get<InboxRepository>(TYPES.InboxRepository);
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute({
    accountId,
  }: GetSummaryPlatformUseCaseParams): Promise<
    DataState<SummaryEntityResponse>
  > {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.getSummaryPlatform({
      accessToken,
      accountId,
    });
  }
}

export default GetSummaryPlatformUseCase;
