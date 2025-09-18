import {container, TYPES} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {injectable} from 'inversify';
import {NotificationsRepository} from '../../domain/repositories/notificationsRepository';
import {NotificationsDataSource} from '../../domain/data_sources/notificationsDataSource';
import {
  GetNotificationsRequestParams,
  GetPendingNotificationsRequestParams,
  SetNotificationsReadRequestParams,
} from '../../domain/entities/notificationsRequestParams';
import {
  ApiPendingNotificationResponse,
  ApiNotificationsResponse,
  ApiNotificationsReadResponse,
} from '../models/apiNotifications';

@injectable()
class NotificationsRepositoryImpl implements NotificationsRepository {
  private dataSource: NotificationsDataSource;

  constructor() {
    this.dataSource = container.get<NotificationsDataSource>(
      TYPES.NotificationsDataSource,
    );
  }

  async getNotifications(
    params: GetNotificationsRequestParams,
  ): Promise<DataState<ApiNotificationsResponse>> {
    try {
      return await this.dataSource.getNotifications(params);
    } catch (error) {
      return new DataFailed(`Failed to fetch notifications ${error}`);
    }
  }

  async getPendingNotifications(
    params: GetPendingNotificationsRequestParams,
  ): Promise<DataState<ApiPendingNotificationResponse>> {
    try {
      return await this.dataSource.getPendingNotifications(params);
    } catch (error) {
      return new DataFailed(`Failed to fetch pending notifications ${error}`);
    }
  }

  async setNotificationRead(
    params: SetNotificationsReadRequestParams,
  ): Promise<DataState<ApiNotificationsReadResponse>> {
    try {
      return await this.dataSource.setNotificationRead(params);
    } catch (error) {
      return new DataFailed(`Failed to set notifications read status ${error}`);
    }
  }
}

export default NotificationsRepositoryImpl;
