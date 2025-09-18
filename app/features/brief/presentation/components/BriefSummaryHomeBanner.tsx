import {TouchableOpacity, ImageBackground, View} from 'react-native';
import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import {Icon} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import tw from 'styles';
import CircularProgress from './CircularProgress';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {useTranslation} from 'react-i18next';
import useBriefProgress from '@app/features/brief/presentation/hooks/useBriefProgress.ts';

const bannerImage = require('@assets/images/brief-overview-home-banner.jpg');

function BriefSummaryHomeBanner() {
  const {navigate} = useNavigation<StackNavigation>();
  const {t} = useTranslation();
  const handleOpenBrief = () => {
    navigate(ScreenRouteConstants.BriefScreen);
  };
  const {briefProgress} = useBriefProgress({type: 'section'});

  return (
    <ImageBackground
      source={bannerImage}
      style={tw`w-full h-106 mt-2 rounded-xl overflow-hidden items-center justify-evenly`}
      imageStyle={tw`rounded-xl`}>
      <LinearGradient
        colors={['rgba(0,0,0,0.8)', 'rgba(0,0,0,0.24)']}
        start={{x: 0, y: 0}}
        end={{x: 0, y: 1}}
        style={tw`absolute inset-0 w-full h-full rounded-xl`}
      />
      <View style={tw`px-6`}>
        <OrbidiText
          text={t('brief.summaryTitle')}
          style={tw`font-geistSemiBold text-2xl tracking-0 text-center text-white`}
        />
        <OrbidiText
          text={t('brief.summaryDescription')}
          style={tw`font-normal text-sm leading-5 tracking-0 text-center text-white top-2`}
        />
      </View>

      <CircularProgress progress={briefProgress} size={120} strokeWidth={12} />
      <TouchableOpacity
        onPress={handleOpenBrief}
        style={tw`w-36 h-12 bg-stateSuccess rounded-full px-5 py-3.5 flex-row items-center justify-center gap-1.5`}>
        <OrbidiText
          text={t('brief.completeButton')}
          style={tw`text-white font-geistSemiBold text-base leading-5 tracking-0`}
        />
        <Icon source="arrow-right" size={20} color="white" />
      </TouchableOpacity>
    </ImageBackground>
  );
}

export default BriefSummaryHomeBanner;
