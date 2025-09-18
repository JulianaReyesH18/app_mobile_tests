import {View, Image} from 'react-native';
import React from 'react';
import PrimaryButton from '@app/common/components/PrimaryButton';
import tw from 'styles';
import {useTranslation} from 'react-i18next';
import VideoTutorialScreenRouteConstants, {
  VideoTutorialStackNavigation,
} from '@app/common/navigation/vide_tutorial_navigator/types';
import {useNavigation} from '@react-navigation/native';
import OrbidiText from '@app/common/components/OrbidiText';
import LinearGradient from 'react-native-linear-gradient';

export default function VideoTutorialWelcomeScreen() {
  const {t} = useTranslation();
  const navigation = useNavigation<VideoTutorialStackNavigation>();
  const handleDiscoverButtonPress = () => {
    navigation.navigate(VideoTutorialScreenRouteConstants.VideoTutorialScreen);
  };

  return (
    <View style={tw`flex-1`}>
      <Image
        source={require('@assets/images/onboarding-welcome.png')}
        style={tw`w-full h-full absolute`}
        resizeMode="cover"
      />
      <LinearGradient
        colors={[
          'rgba(246, 248, 250, 0.2)',
          'rgba(246, 248, 250, 0.2)',
          'rgba(246, 248, 250, 0.8)',
          'rgba(246, 248, 250, 0.9)',
        ]}
        locations={[0, 0.494, 0.6611, 1]}
        style={tw`absolute inset-0`}
      />
      <View style={tw`flex-1 justify-end items-center pb-12`}>
        <OrbidiText
          text={t('videoTutorial.title')}
          style={tw`font-geistSemiBold text-[28px] leading-8 text-center mb-2 mx-5`}
        />
        <OrbidiText
          text={t('videoTutorial.description')}
          style={tw`font-geistMedium text-base text-center mx-5 mb-14`}
        />
        <View style={tw`w-full px-6 `}>
          <PrimaryButton
            containerStyle={tw`h-12 w-full`}
            onPress={handleDiscoverButtonPress}
            text={t('common.discoverButton')}
          />
        </View>
      </View>
    </View>
  );
}
