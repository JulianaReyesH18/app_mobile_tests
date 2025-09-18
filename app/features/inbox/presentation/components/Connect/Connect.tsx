import {SocialMediaAuth} from '@app/common/components';
import Signal from '@app/common/components/icons/Signal';
import OrbidiText from '@app/common/components/OrbidiText';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';

export const Connect = () => {
  const {t} = useTranslation();
  useTrackPageView('inbox.connectionScreenView');

  return (
    <View style={tw`w-full items-center pb-10`}>
      <View style={tw`w-full items-center mt-20`}>
        <Signal />
      </View>
      <OrbidiText
        style={tw`leading-10 text-8 w-[70%] mt-11 text-center font-geistMedium`}
        text={t('inbox.section.title')}
      />
      <OrbidiText
        style={tw`text-sm text-center font-normal mt-4 text-textSoft font-geistMedium`}
        text={t('inbox.section.description')}
      />
      <View style={tw`mt-12 w-full px-4`}>
        <SocialMediaAuth roundedButton />
      </View>
    </View>
  );
};
