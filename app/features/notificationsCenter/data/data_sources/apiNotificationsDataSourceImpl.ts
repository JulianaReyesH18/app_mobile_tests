import {NOTIFICATIONS_CENTER_SERVICE_URL} from '@app/common/constants/apiConstants';
import {DataState} from '@app/common/resources/DataState';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import {injectable} from 'inversify';
import {NotificationsDataSource} from '../../domain/data_sources/notificationsDataSource';
import {
  GetNotificationsRequestParams,
  GetPendingNotificationsRequestParams,
  SetNotificationsReadRequestParams,
} from '../../domain/entities/notificationsRequestParams';
import FetchUtils from '@app/common/utils/FetchUtils';
import {
  ApiPendingNotificationResponse,
  ApiNotificationsResponse,
  ApiNotificationsReadResponse,
} from '../models/apiNotifications';

const notificationsHttpHandler = new HttpRequestHandler(
  NOTIFICATIONS_CENTER_SERVICE_URL,
);

@injectable()
class ApiNotificationsDataSourceImpl implements NotificationsDataSource {
  async getNotifications(
    params: GetNotificationsRequestParams,
  ): Promise<DataState<ApiNotificationsResponse>> {
    const {accountUuid, accessToken, page, size} = params;
    const queryParams = FetchUtils.buildQueryParams({
      page,
      size,
    });

    return await notificationsHttpHandler.get<ApiNotificationsResponse>(
      `/${accountUuid}?${queryParams}`,
      accessToken,
    );
  }

  async getPendingNotifications(
    params: GetPendingNotificationsRequestParams,
  ): Promise<DataState<ApiPendingNotificationResponse>> {
    const {accessToken, accountUuid} = params;

    return await notificationsHttpHandler.get<ApiPendingNotificationResponse>(
      `/${accountUuid}/pending`,
      accessToken,
    );
  }

  async setNotificationRead(
    params: SetNotificationsReadRequestParams,
  ): Promise<DataState<ApiNotificationsReadResponse>> {
    const {accountUuid, accessToken} = params;
    return await notificationsHttpHandler.patch<ApiNotificationsReadResponse>({
      requestBody: {},
      endpoint: `/${accountUuid}/seen`,
      accessToken,
    });
  }
}

export default ApiNotificationsDataSourceImpl;
