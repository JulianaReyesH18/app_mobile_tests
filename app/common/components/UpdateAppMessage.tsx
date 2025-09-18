import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Keyboard, Platform, Pressable, SafeAreaView, View} from 'react-native';

import OrbidiText from '@app/common/components/OrbidiText';
import {widthWithPadding} from '@app/common/constants/deviceConstants';
import remoteConfigInstance from '@app/common/utils/RemoteConfig/RemoteConfig';
import {CurrentStoreAppVersionEntity} from '@app/features/appVersionChecker/domain/entities/currentStoreAppVersion';
import useAppVersionChecker from '@app/features/appVersionChecker/presentation/hooks/useAppVersionChecker';
import tw from 'styles';
import {APP_BUILD_NUMBER} from '../constants/appConstants';
import LinkinUtils from '../utils/LinkinUtils';
import ShipLaunchIcon from './icons/ShipLaunchIcon';
import PrimaryButton from './PrimaryButton';
import DismissKeyboardHOC from './DismissKeyboardHOC';
import {isDev} from '../constants/apiConstants';
import {RemoteConfigKeys} from '../utils/RemoteConfig/constants';

enum UpdateState {
  NO_NEED_TO_UPDATE,
  OPTIONAL_UPDATE,
  MANDATORY_UPDATE,
}

const UpdateAppMessage = () => {
  const [skipped, setSkipped] = useState(false);
  const {t} = useTranslation();
  const data = useAppVersionChecker();
  const enableCheckAppVersion = remoteConfigInstance
    .getRemoteValue(RemoteConfigKeys.EnableCheckAppVersion)
    .asBoolean();

  useEffect(() => {
    // hide keyboard after 1 second in case keyboard is open
    setTimeout(() => {
      Keyboard.dismiss();
    }, 1000);
  }, []);

  const updateState = getUpdateState(data);

  const shouldShowUpdateMessage =
    updateState !== UpdateState.NO_NEED_TO_UPDATE &&
    !skipped &&
    enableCheckAppVersion;

  const showSkipButton = updateState === UpdateState.OPTIONAL_UPDATE || isDev;

  return shouldShowUpdateMessage ? (
    <View style={tw`flex-1 absolute h-full w-full z-99 bg-background`}>
      <DismissKeyboardHOC>
        <SafeAreaView
          style={tw`w-[${widthWithPadding}px] mx-4 mb-8 items-center flex-1`}>
          <ShipLaunchIcon style={tw`mt-8`} />
          <View style={tw`flex-1`} />
          <OrbidiText
            style={tw`leading-10 text-8 text-center font-geistMedium mx-2`}
            text={t('update.title')}
          />
          <OrbidiText
            style={tw`text-3.5 text-center text-textSoft mt-2 mx-2`}
            text={t('update.description')}
          />
          <View style={tw`flex-1`} />
          <PrimaryButton
            onPress={openStore}
            text={t('update.updateNowButton')}
            containerStyle={tw`w-full`}
          />
          {showSkipButton && (
            <Pressable
              onPress={() => {
                setSkipped(true);
              }}>
              <OrbidiText
                style={tw`text-3.5 text-center text-textSoft mt-4`}
                text={t('update.laterButton')}
              />
            </Pressable>
          )}
        </SafeAreaView>
      </DismissKeyboardHOC>
    </View>
  ) : null;
};

function getUpdateState(
  currentStoreAppVersions: CurrentStoreAppVersionEntity[] | null | undefined,
) {
  if (!currentStoreAppVersions) {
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
}

function openStore() {
  LinkinUtils.openStore();
}

export default UpdateAppMessage;
