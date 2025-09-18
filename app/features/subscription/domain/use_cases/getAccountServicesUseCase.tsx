import {container, TYPES} from '@app/common/inversify.config';
import {DataState, DataFailed} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {SubscriptionEntity} from '@app/features/subscription/domain/entities/subscription';
import {SubscriptionRepository} from '@app/features/subscription/domain/repositories/subscriptionRepository';
import {injectable} from 'inversify';

interface GetAccountServicesUseCaseParams {
  accountUuid: string;
}
@injectable()
class GetAccountServicesUseCase
  implements
    UseCase<
      DataState<SubscriptionEntity | null>,
      GetAccountServicesUseCaseParams
    >
{
  private repository: SubscriptionRepository;
  private authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<SubscriptionRepository>(
      TYPES.SubscriptionRepository,
    );
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute({
    accountUuid,
  }: GetAccountServicesUseCaseParams): Promise<
    DataState<SubscriptionEntity | null>
  > {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (!accessToken) {
      return new DataFailed('Token is not valid');
    }

    const subscription = await this.repository.getSubscription({
      token: accessToken,
      accountUuid,
    });

    return subscription;
  }
}

export default GetAccountServicesUseCase;
