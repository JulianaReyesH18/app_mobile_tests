import {container, TYPES} from '@app/common/inversify.config';
import DeviceRegisterRepository from './domain/repositories/DeviceRegisterRepository';
import HandleNotificationPermissionUseCase from './use_cases/handleUserPermissionUseCase';

interface IPushNotification {
  initConfig(): void;
}

class FirebasePushNotification implements IPushNotification {
  private readonly deviceRegisterRepository: DeviceRegisterRepository;
  private readonly notificationPermissionUseCase: HandleNotificationPermissionUseCase;

  constructor() {
    this.notificationPermissionUseCase =
      container.get<HandleNotificationPermissionUseCase>(
        TYPES.HandleNotificationPermissionUseCase,
      );
    this.deviceRegisterRepository = container.get<DeviceRegisterRepository>(
      TYPES.DeviceRegisterRepository,
    );
  }
  async initConfig() {
    await this.handleUserPermissions();
    await this.registerDeviceIfNecessary();
  }

  private async handleUserPermissions() {
    await this.notificationPermissionUseCase.execute();
  }

  private async registerDeviceIfNecessary() {
    const isDeviceRegistered = this.deviceRegisterRepository.checkRegister();
    if (!isDeviceRegistered) {
      await this.deviceRegisterRepository.register();
    }
  }
}

export default FirebasePushNotification;
