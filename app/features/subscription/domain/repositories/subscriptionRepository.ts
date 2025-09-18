import {DataState} from '@app/common/resources/DataState';
import {SubscriptionEntity} from '@app/features/subscription/domain/entities/subscription';
import {
  CancelSubscriptionRequestParams,
  CancelSubscriptionResponse,
  GetSubscriptionRequestParams,
} from '@app/features/subscription/domain/data_sources/subscriptionDataSource';

interface SubscriptionRepository {
  getSubscription(
    params: GetSubscriptionRequestParams,
  ): Promise<DataState<SubscriptionEntity>>;
  cancelSubscription(
    params: CancelSubscriptionRequestParams,
  ): Promise<DataState<CancelSubscriptionResponse>>;
}

export type {SubscriptionRepository};
