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

interface NotificationsRepository {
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

export type {NotificationsRepository};
