import {AppStorageKeys} from '@app/common/hooks/useAppStorage';
import {FirebaseMessagingTypes} from '@react-native-firebase/messaging';
import {PermissionStatus} from 'react-native';

export interface PermissionsManager {
  requestPushNotificationsPermissionAndroid(): Promise<PermissionStatus>;
  requestPushNotificationsPermissioniOS(): Promise<FirebaseMessagingTypes.AuthorizationStatus>;
  savePermission(
    permission: boolean,
    storageKey: AppStorageKeys,
  ): Promise<void>;
  checkPermission(): Promise<unknown>;
}
