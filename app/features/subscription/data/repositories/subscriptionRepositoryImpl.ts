import {TYPES, container} from '@app/common/inversify.config';
import {DataState} from '@app/common/resources/DataState';
import {injectable} from 'inversify';
import {SubscriptionRepository} from '@app/features/subscription/domain/repositories/subscriptionRepository';
import {
  CancelSubscriptionRequestParams,
  CancelSubscriptionResponse,
  GetSubscriptionRequestParams,
  SubscriptionDataSource,
} from '@app/features/subscription/domain/data_sources/subscriptionDataSource';
import {SubscriptionEntity} from '@app/features/subscription/domain/entities/subscription';

@injectable()
class SubscriptionRepositoryImpl implements SubscriptionRepository {
  private subscriptionDataSource: SubscriptionDataSource;

  constructor() {
    this.subscriptionDataSource = container.get<SubscriptionDataSource>(
      TYPES.SubscriptionDataSource,
    );
  }

  async getSubscription(
    params: GetSubscriptionRequestParams,
  ): Promise<DataState<SubscriptionEntity>> {
    return await this.subscriptionDataSource.getSubscription(params);
  }

  async cancelSubscription(
    params: CancelSubscriptionRequestParams,
  ): Promise<DataState<CancelSubscriptionResponse>> {
    return await this.subscriptionDataSource.cancelSubscription(params);
  }
}

export {SubscriptionRepositoryImpl};
