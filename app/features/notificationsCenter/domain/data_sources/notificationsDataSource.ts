import {DataState} from '@app/common/resources/DataState';
import {
  ApiPendingNotificationResponse,
  ApiNotificationsResponse,
  ApiNotificationsReadResponse,
} from '../../data/models/apiNotifications';
import {
  GetNotificationsRequestParams,
  GetPendingNotificationsRequestParams,
  SetNotificationsReadRequestParams,
} from '../entities/notificationsRequestParams';

interface NotificationsDataSource {
  getNotifications(
    params: GetNotificationsRequestParams,
  ): Promise<DataState<ApiNotificationsResponse>>;

  getPendingNotifications(
    params: GetPendingNotificationsRequestParams,
  ): Promise<DataState<ApiPendingNotificationResponse>>;

  setNotificationRead(
    params: SetNotificationsReadRequestParams,
  ): Promise<DataState<ApiNotificationsReadResponse>>;
}

export type {NotificationsDataSource};
