import React from 'react';
import {useTranslation} from 'react-i18next';
import {Pressable, SafeAreaView, View} from 'react-native';

import DismissKeyboardHOC from '@app/common/components/DismissKeyboardHOC';
import ShipLaunchIcon from '@app/common/components/icons/ShipLaunchIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {isDev} from '@app/common/constants/apiConstants';
import {widthWithPadding} from '@app/common/constants/deviceConstants';
import LinkinUtils from '@app/common/utils/LinkinUtils';
import tw from 'styles';
import {useAppVersionCheckerStore} from '../stores/appVersionCheckerStore';
import {UpdateState} from '@app/common/utils/AppVersionCheckerUtils';

const AppVersionCheckerScreen = () => {
  const {setSkipped, updateState} = useAppVersionCheckerStore();
  const {t} = useTranslation();

  const showSkipButton = updateState === UpdateState.OPTIONAL_UPDATE || isDev;

  return (
    <View style={tw`flex-1 absolute h-full w-full bg-background`}>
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
  );
};

function openStore() {
  LinkinUtils.openStore();
}

export default AppVersionCheckerScreen;
