import DeviceRegisterRepository from '../../domain/repositories/DeviceRegisterRepository';
import {injectable} from 'inversify';
import {DeviceRegisterDataSource} from '../../domain/data_sources/DeviceRegisterDataSource';
import {container, TYPES} from '@app/common/inversify.config';

@injectable()
class DeviceRegisterRepositoryImpl implements DeviceRegisterRepository {
  private readonly deviceRegisterDataSource: DeviceRegisterDataSource;

  constructor() {
    this.deviceRegisterDataSource = container.get<DeviceRegisterDataSource>(
      TYPES.DeviceRegisterDataSource,
    );
  }

  async register(): Promise<void> {
    return this.deviceRegisterDataSource.register();
  }

  checkRegister() {
    return this.deviceRegisterDataSource.checkRegister();
  }
}

export default DeviceRegisterRepositoryImpl;
