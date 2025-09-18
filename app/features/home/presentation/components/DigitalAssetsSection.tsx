import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import tw from 'styles';

import OrbidiText from '@app/common/components/OrbidiText';
import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';

export default function DigitalAssetsSection() {
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();
  const {enableDigitalAssets} = useEnableFeatures();

  if (!enableDigitalAssets) {
    return null;
  }

  const handlePress = () => {
    navigate(ScreenRouteConstants.DigitalAssetsScreen);
  };

  return (
    <View style={tw`mt-5`}>
      <View style={tw`flex-row items-center justify-between mb-3`}>
        <OrbidiText
          text={t('digitalAssets.title')}
          style={tw`text-lg font-geistSemiBold text-titlePrimary`}
        />
      </View>
      <TouchableOpacity
        onPress={handlePress}
        style={tw`border border-tagNeutralBorder rounded-xl bg-white p-4`}>
        <View style={tw`flex-row items-center justify-between`}>
          <OrbidiText
            text={t('digitalAssets.title')}
            style={tw`text-base font-geistMedium text-titlePrimary`}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
}
