import {View, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import RightArrowIcon from '@app/common/components/icons/RightArrowIcon';
import LinearGradient from 'react-native-linear-gradient';
import {useTranslation} from 'react-i18next';
interface TypeformBannerProps {
  onPress: () => void;
}

const TypeformBanner = ({onPress}: TypeformBannerProps) => {
  const {t} = useTranslation();
  return (
    <TouchableOpacity onPress={onPress}>
      <LinearGradient
        colors={[
          tw.color('purpleBannerGradientStart') as string,
          tw.color('purpleBannerGradientEnd') as string,
        ]}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={tw`flex-row justify-center items-center rounded-[20px] py-3 mt-6 px-5`}>
        <View style={tw`flex-row`}>
          <Image
            source={require('@app/common/components/icons/HandHoldingPhone.png')}
          />
          <View style={tw`justify-center gap-1 flex-0.9 align-center pl-4`}>
            <OrbidiText
              text={t('home.typeFormBanner.title')}
              style={tw`text-lg text-white font-bold`}
            />
            <OrbidiText
              text={t('home.typeFormBanner.description')}
              style={tw`text-xs text-white`}
            />
          </View>
        </View>
        <RightArrowIcon />
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default TypeformBanner;
