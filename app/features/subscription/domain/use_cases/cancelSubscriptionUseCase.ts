import {container, TYPES} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {SubscriptionRepository} from '@app/features/subscription/domain/repositories/subscriptionRepository';
import {injectable} from 'inversify';
import {CancelSubscriptionResponse} from '../data_sources/subscriptionDataSource';
import {PlanName} from '../entities/subscription';

export interface CancelSubscriptionUseCaseParams {
  accountUuid: string;
  reason: string;
  otherReason?: string;
  planName: PlanName;
}
@injectable()
class CancelSubscriptionUseCase
  implements
    UseCase<
      DataState<CancelSubscriptionResponse>,
      CancelSubscriptionUseCaseParams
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
    planName,
    reason,
    otherReason,
  }: CancelSubscriptionUseCaseParams): Promise<
    DataState<CancelSubscriptionResponse>
  > {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (!accessToken) {
      return new DataFailed('Token is not valid');
    }

    const subscription = await this.repository.cancelSubscription({
      token: accessToken,
      accountUuid,
      planName,
      reason,
      otherReason,
    });

    return subscription;
  }
}

export default CancelSubscriptionUseCase;
