import {CurrentStoreAppVersionEntity} from '@app/features/appVersionChecker/domain/entities/currentStoreAppVersion';
import {APP_BUILD_NUMBER} from '../constants/appConstants';
import {Platform} from 'react-native';
import remoteConfigInstance from './RemoteConfig/RemoteConfig';
import {RemoteConfigKeys} from './RemoteConfig/constants';

export enum UpdateState {
  NO_NEED_TO_UPDATE,
  OPTIONAL_UPDATE,
  MANDATORY_UPDATE,
}

export const getUpdateState = (
  currentStoreAppVersions: CurrentStoreAppVersionEntity[] | null | undefined,
) => {
  const enableCheckAppVersion = remoteConfigInstance
    .getRemoteValue(RemoteConfigKeys.EnableCheckAppVersion)
    .asBoolean();

  if (!currentStoreAppVersions || !enableCheckAppVersion) {
    return UpdateState.NO_NEED_TO_UPDATE;
  }

  const installedAppVersion = parseInt(APP_BUILD_NUMBER, 10);
  const currentStoreAppVersion = currentStoreAppVersions.find(
    version => version.store === Platform.OS,
  );

  if (!currentStoreAppVersion) {
    return UpdateState.NO_NEED_TO_UPDATE;
  }

  const minRequiredVersion = currentStoreAppVersion?.minRequiredVersion || 1;
  const currentStoreAppVersionBuildNumber =
    currentStoreAppVersion.storeVersion?.buildNumber || 1;

  if (minRequiredVersion > installedAppVersion) {
    return UpdateState.MANDATORY_UPDATE;
  }

  if (currentStoreAppVersionBuildNumber > installedAppVersion) {
    return UpdateState.OPTIONAL_UPDATE;
  }

  return UpdateState.NO_NEED_TO_UPDATE;
};
