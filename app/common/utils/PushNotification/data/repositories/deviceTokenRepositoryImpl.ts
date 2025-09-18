import {container, TYPES} from '@app/common/inversify.config';
import DeviceTokenDataSource, {
  SubscribeToTokenRequestParams,
  UpdateDeviceTokenRequestParams,
} from '../../domain/data_sources/deviceTokenDataSource';
import DeviceTokenRepository from '../../domain/repositories/deviceTokenRepository';
import {DataState} from '@app/common/resources/DataState';
import DeviceTokenUpdate from '../../domain/entities/DeviceTokenUpdate';

class DeviceTokenRepositoryImpl implements DeviceTokenRepository {
  private readonly deviceTokenDataSource: DeviceTokenDataSource;

  constructor() {
    this.deviceTokenDataSource = container.get<DeviceTokenDataSource>(
      TYPES.DeviceTokenDataSource,
    );
  }
  async requestToken() {
    return this.deviceTokenDataSource.requestToken();
  }

  getToken() {
    return this.deviceTokenDataSource.getToken();
  }

  update(deviceToken: string) {
    return this.deviceTokenDataSource.update(deviceToken);
  }

  save(params: UpdateDeviceTokenRequestParams) {
    return this.deviceTokenDataSource.save(params);
  }

  remove(params: UpdateDeviceTokenRequestParams) {
    return this.deviceTokenDataSource.remove(params);
  }

  removeFromStorage(): void {
    return this.deviceTokenDataSource.removeFromStorage();
  }

  subscribeToTopic(
    params: SubscribeToTokenRequestParams,
  ): Promise<DataState<DeviceTokenUpdate>> {
    return this.deviceTokenDataSource.subscribeToTopic(params);
  }
}

export default DeviceTokenRepositoryImpl;
