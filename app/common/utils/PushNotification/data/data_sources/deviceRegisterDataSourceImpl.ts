import messaging from '@react-native-firebase/messaging';
import {DeviceRegisterDataSource} from '../../domain/data_sources/deviceRegisterDataSource';

class DeviceRegisterDataSourceImpl implements DeviceRegisterDataSource {
  async register(): Promise<void> {
    return messaging().registerDeviceForRemoteMessages();
  }

  checkRegister() {
    return messaging().isDeviceRegisteredForRemoteMessages;
  }
}

export default DeviceRegisterDataSourceImpl;
