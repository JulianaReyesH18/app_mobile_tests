import {DataFailed} from '@app/common/resources/DataState';
import {injectable} from 'inversify';
import {AppStorageKeys} from '@app/common/hooks/useAppStorage';
import {Platform} from 'react-native';
import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';
import {PermissionsManager} from '../domain/contracts/PermissionManager';
import {container, TYPES} from '@app/common/inversify.config';

@injectable()
class HandleNotificationPermissionUseCase {
  private readonly userPermissionManager: PermissionsManager;

  constructor() {
    this.userPermissionManager = container.get<PermissionsManager>(
      TYPES.PermissionsManager,
    );
  }

  async execute() {
    try {
      const pushNotificationPermissionStatus =
        await this.userPermissionManager.checkPermission();
      const notificationPermissionIsUnknown =
        pushNotificationPermissionStatus ===
        messaging.AuthorizationStatus.NOT_DETERMINED;
      if (notificationPermissionIsUnknown) {
        if (Platform.OS === 'android') {
          const permission =
            await this.userPermissionManager.requestPushNotificationsPermissionAndroid();
          if (permission === 'granted') {
            await this.userPermissionManager.savePermission(
              true,
              AppStorageKeys.IsAuthorizedPushNotification,
            );
          }
        } else if (Platform.OS === 'ios') {
          const permission =
            await this.userPermissionManager.requestPushNotificationsPermissioniOS();
          if (
            permission === FirebaseMessagingTypes.AuthorizationStatus.AUTHORIZED
          ) {
            await this.userPermissionManager.savePermission(
              true,
              AppStorageKeys.IsAuthorizedPushNotification,
            );
          }
        }
      }
    } catch (error) {
      console.log('error', error);
      return new DataFailed('Error');
    }
  }
}

export default HandleNotificationPermissionUseCase;
