import {MMKVLoader, useMMKVStorage} from 'react-native-mmkv-storage';

export const appStorage = new MMKVLoader().initialize();

export enum AppStorageKeys {
  IsKnownDevice = 'isKnownDevice',
  FcmToken = 'FcmToken',
  IsAuthorizedPushNotification = 'IsAuthorizedPushNotification',
  ProposalsToApprove = 'proposalsToApprove',
  ConversationToClose = 'conversationToClose',
  GalleryBannerDismissedAccounts = 'GalleryBannerDismissedAccounts',
  HasSeenGalleryTour = 'userHasSeenGalleryTour',
  HasSeenHomeTour = 'userHasSeenHomeTour',
  HasSeenProposalsTour = 'userHasSeenProposalsTour',
  HasCompletedOnboardingVideos = 'userHasCompletedOnboardingVideos',
  HasCompletedBrief = 'userHasCompletedBrief',
  IsFirstTimeBrief = 'isFirstTimeBrief',
}

export enum DeviceKnownTypes {
  Known = 'KNOWN',
  Unknown = 'UNKNOWN',
}

export enum PushNotificationAuthorizationStatus {
  Authorized = 'AUTHORIZED',
  Denied = 'DENIED',
  Unknown = 'UNKNOWN',
}

export type UserStorageValue = {
  [userId: string]: boolean;
};

const useAppStorage = <T>(appStorageKey: AppStorageKeys, defaultValue: T) => {
  const [keyValue, setKeyValue] = useMMKVStorage<T>(
    appStorageKey,
    appStorage,
    defaultValue,
  );

  return [keyValue, setKeyValue] as const;
};

export default useAppStorage;
