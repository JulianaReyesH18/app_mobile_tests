import {DataState} from '@app/common/resources/DataState';
import {injectable} from 'inversify';
import {
  CancelSubscriptionRequestParams,
  CancelSubscriptionResponse,
  GetSubscriptionRequestParams,
  SubscriptionDataSource,
} from '@app/features/subscription/domain/data_sources/subscriptionDataSource';
import {SubscriptionEntity} from '@app/features/subscription/domain/entities/subscription';
import {
  TRACKING_SERVICE_URL,
  USER_SERVICE_URL,
} from '@app/common/constants/apiConstants';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';

const subscriptionHttpHandler = new HttpRequestHandler(TRACKING_SERVICE_URL);
const accountsHttpHandler = new HttpRequestHandler(USER_SERVICE_URL);

@injectable()
class SubscriptionDataSourceImpl implements SubscriptionDataSource {
  async getSubscription(
    params: GetSubscriptionRequestParams,
  ): Promise<DataState<SubscriptionEntity>> {
    return await subscriptionHttpHandler.get<SubscriptionEntity>(
      `/user-profile/account/${params.accountUuid}/services`,
      params.token,
    );
  }

  async cancelSubscription(
    params: CancelSubscriptionRequestParams,
  ): Promise<DataState<CancelSubscriptionResponse>> {
    return await accountsHttpHandler.post<CancelSubscriptionResponse>(
      {
        reason: params.reason,
        other_reason: params.otherReason,
        plan_name: params.planName,
      },
      `/accounts/${params.accountUuid}/plans/cancel`,
      params.token,
    );
  }
}

export {SubscriptionDataSourceImpl};
