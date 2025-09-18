import {DataState} from '@app/common/resources/DataState';
import {SubscriptionEntity} from '@app/features/subscription/domain/entities/subscription';

interface SubscriptionDataSource {
  getSubscription(
    params: GetSubscriptionRequestParams,
  ): Promise<DataState<SubscriptionEntity>>;
  cancelSubscription(
    params: CancelSubscriptionRequestParams,
  ): Promise<DataState<CancelSubscriptionResponse>>;
}

interface BaseSubscriptionRequestParams {
  accountUuid: string;
  token: string;
}

export interface GetSubscriptionRequestParams
  extends BaseSubscriptionRequestParams {}

export interface CancelSubscriptionRequestParams
  extends BaseSubscriptionRequestParams {
  reason: string;
  otherReason?: string;
  planName: string;
}

export interface CancelSubscriptionResponse {
  message: string;
}

export type {SubscriptionDataSource};
