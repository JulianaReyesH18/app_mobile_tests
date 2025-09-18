import React from 'react';
import {View, SafeAreaView} from 'react-native';
import {useTranslation} from 'react-i18next';
import tw from 'styles';
import AppBar from '@app/common/components/AppBar';
import {widthWithPadding} from '@app/common/constants/deviceConstants';
import OrbidiText from '@app/common/components/OrbidiText';
import {SocialMediaAuth} from '@app/common/components/';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';

const SettingsDetailScreen = () => {
  const {t} = useTranslation();
  useTrackPageView('inbox.settingsScreenView');

  return (
    <SafeAreaView style={tw`flex-1`}>
      <View style={tw`flex-1`}>
        <AppBar title={t('settings.title')} showOrbidiIsotype={false} />
        <View style={tw`w-[${widthWithPadding}px] mx-auto`}>
          <View style={tw`mx-4`}>
            <OrbidiText
              style={tw`text-sm text-textSoft text-left mb-10 font-geistMedium`}
              text={t('settings.description')}
            />
            <View>
              <OrbidiText
                style={tw`text-sm font-normal text-textSub text-left font-geistMedium`}
                text={t('settings.section.socialMedia.title')}
              />
              <View style={tw`mt-4`}>
                <SocialMediaAuth />
              </View>
              <View />
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SettingsDetailScreen;
