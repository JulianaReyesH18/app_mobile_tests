import {appStorage, AppStorageKeys} from '@app/common/hooks/useAppStorage';
import messaging, {
  firebase,
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';
import {PermissionsAndroid, PermissionStatus, Platform} from 'react-native';
import {PermissionsManager} from '../../domain/contracts/PermissionManager';

export class PermissionsManagerImpl implements PermissionsManager {
  async requestPushNotificationsPermissionAndroid(): Promise<PermissionStatus> {
    return PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
  }

  async requestPushNotificationsPermissioniOS(): Promise<FirebaseMessagingTypes.AuthorizationStatus> {
    return messaging().requestPermission();
  }

  async savePermission(
    permission: boolean,
    storageKey: AppStorageKeys,
  ): Promise<void> {
    await appStorage.setItem(storageKey, permission ? 'true' : 'false');
  }

  async checkPermission(): Promise<FirebaseMessagingTypes.AuthorizationStatus> {
    if (Platform.OS === 'android') {
      const notificationPermission = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
      if (notificationPermission) {
        return firebase.messaging.AuthorizationStatus.AUTHORIZED;
      }
      return firebase.messaging.AuthorizationStatus.NOT_DETERMINED;
    }
    return messaging().hasPermission();
  }
}
