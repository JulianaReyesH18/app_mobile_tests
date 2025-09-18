import {DataState} from '@app/common/resources/DataState';
import DeviceTokenUpdate from '../entities/DeviceTokenUpdate';

export interface UpdateDeviceTokenRequestParams {
  userId: string;
  deviceToken: string;
  accessToken: string;
}
export interface SubscribeToTokenRequestParams {
  userId: string;
  accessToken: string;
  topic: string;
}

export interface TokenFetcher {
  requestToken(): Promise<DataState<string>>;
  getToken(): Promise<unknown>;
}

export interface TokenUpdater {
  update(deviceToken: string): void;
  save(
    params: UpdateDeviceTokenRequestParams,
  ): Promise<DataState<DeviceTokenUpdate>>;
  remove(
    params: UpdateDeviceTokenRequestParams,
  ): Promise<DataState<DeviceTokenUpdate>>;
  removeFromStorage(): void;
  subscribeToTopic(
    params: SubscribeToTokenRequestParams,
  ): Promise<DataState<DeviceTokenUpdate>>;
}
interface DeviceTokenDataSource extends TokenFetcher, TokenUpdater {}

export default DeviceTokenDataSource;
