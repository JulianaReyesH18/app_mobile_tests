import React from 'react';
import {SafeAreaView, View} from 'react-native';
import tw from 'styles';
import {useTranslation} from 'react-i18next';

import LinkinUtils from '@app/common/utils/LinkinUtils';

import AppBar from '@app/common/components/AppBar';
import OrbidiText from '@app/common/components/OrbidiText';
import {PngIcon} from '@app/common/components/icons/PngIcon';
import {TouchableButton} from '@app/common/components/buttons/TouchableButton';

const DataFaileWarning = () => {
  const {t} = useTranslation();

  const onPressContact = () => {
    LinkinUtils.openAgentWhatsappChat();
  };

  return (
    <SafeAreaView style={tw`flex flex-1`}>
      <AppBar showGoBack title={t('competitors.title')} titleWeight={'600'} />
      <View style={tw`flex-1 items-center p-12`}>
        <PngIcon iconName={'dataSheet'} />
        <OrbidiText
          text={t('competitors.failedData')}
          style={tw`my-8 font-geistSemiBold text-28px text-center`}
        />
        <OrbidiText
          text={t('competitors.contactUs')}
          style={tw`text-15px text-center mb-8`}
        />
        <TouchableButton
          style={tw`bg-black p-3 px-5 rounded-full`}
          onPress={onPressContact}>
          <OrbidiText
            text={t('competitors.contactOrbidi')}
            style={tw`text-15px text-center text-white font-geistMedium text-16px`}
          />
        </TouchableButton>
      </View>
    </SafeAreaView>
  );
};

export default DataFaileWarning;
