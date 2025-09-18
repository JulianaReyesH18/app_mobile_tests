import {appStorage, AppStorageKeys} from '@app/common/hooks/useAppStorage';
import messaging from '@react-native-firebase/messaging';
import DeviceTokenDataSource, {
  SubscribeToTokenRequestParams,
  UpdateDeviceTokenRequestParams,
} from '../../domain/data_sources/deviceTokenDataSource';
import DeviceTokenUpdate from '../../domain/entities/DeviceTokenUpdate';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import {
  ApiResponseErrors,
  PUSH_NOTIFICATIONS_SERVICE_URL,
} from '@app/common/constants/apiConstants';
import {
  DataFailed,
  DataState,
  DataSuccess,
} from '@app/common/resources/DataState';

const pushNotificationsHttpHandler = new HttpRequestHandler(
  PUSH_NOTIFICATIONS_SERVICE_URL,
);

class DeviceTokenDataSourceImpl implements DeviceTokenDataSource {
  async requestToken(): Promise<DataState<string>> {
    try {
      const token = await messaging().getToken();
      return new DataSuccess(token);
    } catch (e) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }

  getToken() {
    return appStorage.getItem(AppStorageKeys.FcmToken);
  }

  update(deviceToken: string) {
    appStorage.setItem(AppStorageKeys.FcmToken, deviceToken);
  }

  async remove(params: UpdateDeviceTokenRequestParams) {
    try {
      return await pushNotificationsHttpHandler.delete<DeviceTokenUpdate>({
        requestBody: {
          user_id: params.userId,
        },
        endpoint: '/device-management/device',
        accessToken: params.accessToken,
        customHeaders: {'X-Device-Token': params.deviceToken},
      });
    } catch (e) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }

  removeFromStorage(): void {
    appStorage.removeItem(AppStorageKeys.FcmToken);
  }

  async save(
    params: UpdateDeviceTokenRequestParams,
  ): Promise<DataState<DeviceTokenUpdate>> {
    try {
      return await pushNotificationsHttpHandler.post<DeviceTokenUpdate>(
        {
          user_id: params.userId,
        },
        '/device-management/device',
        params.accessToken,
        {'X-Device-Token': params.deviceToken},
      );
    } catch (e) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }

  async subscribeToTopic(
    params: SubscribeToTokenRequestParams,
  ): Promise<DataState<DeviceTokenUpdate>> {
    try {
      return await pushNotificationsHttpHandler.post<DeviceTokenUpdate>(
        {
          user_id: params.userId,
          topic: params.topic,
        },
        '/device-management/device/topic',
        params.accessToken,
      );
    } catch (e) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }
}

export default DeviceTokenDataSourceImpl;
