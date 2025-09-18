import React from 'react';
import {View, Image, TouchableOpacity} from 'react-native';
import {Shadow} from 'react-native-shadow-2';
import {useTranslation} from 'react-i18next';
import tw from 'styles';
import {AssetCardProps} from './types';
import OrbidiText from '@app/common/components/OrbidiText';

export default function AssetCard({
  iconPath,
  title,
  status,
  onPress,
  width = 120,
}: AssetCardProps) {
  const {t} = useTranslation();

  return (
    <TouchableOpacity onPress={onPress}>
      <Shadow
        style={tw`rounded-4`}
        containerStyle={tw`rounded-4`}
        offset={[0, 2]}
        distance={4}
        startColor={'#5d5d5d14'}
        endColor={'#5d5d5d00'}>
        <View
          style={tw`py-4 px-3 w-[${width}px] h-32.5 bg-white rounded-4 items-center justify-center`}>
          <View
            style={tw`w-8 h-8 rounded-2 items-center justify-center py-1 px-0.5`}>
            <Image source={iconPath} style={tw`w-5 h-5`} resizeMode="contain" />
          </View>

          <OrbidiText
            style={tw`text-4 font-geistSemiBold text-black text-center mb-1 mt-1.5 max-w-full leading-[20px]`}
            numberOfLines={2}
            ellipsizeMode="tail">
            {title}
          </OrbidiText>

          <View
            style={tw`bg-digitalAssets-status-background rounded-full flex-row items-center gap-1 p-2 h-7.5`}>
            <Image
              source={require('assets/icons/tick-circle.png')}
              style={tw`w-3.5 h-3.5`}
              resizeMode="contain"
            />
            <OrbidiText
              style={tw`text-digitalAssets-status-text text-3.25 h-4 leading-4 items-center justify-center font-geistMedium`}
              text={t(`digitalAssets.status.${status}`)}
            />
          </View>
        </View>
      </Shadow>
    </TouchableOpacity>
  );
}
