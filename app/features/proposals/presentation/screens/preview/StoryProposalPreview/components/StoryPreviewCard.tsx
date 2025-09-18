import {widthWithPadding} from '@app/common/constants/deviceConstants';
import {SocialMediaPost} from '@app/features/proposals/presentation/screens/view_proposal/components/SocialMediaPost';
import React from 'react';
import {View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import tw from 'styles';
import CurrentImageIndicator from './CurrentImageIndicator';
import StoryMedia from './StoryMedia';
import StoryPreviewFooter from './StoryPreviewFooter';
import useProposalStoryMedia from '@app/features/proposals/presentation/hooks/useProposalStoryMedia';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';

export default function StoryPreviewCard() {
  const {
    currentIndex,
    setCurrentIndex,
    setIsMediaPaused,
    setMediaDuration,
    mediaDuration,
    mediaDefaultDuration,
    isMediaPaused,
    mediaUri,
    mediaType,
    mediaLength,
    isPremium,
  } = useProposalStoryMedia();

  const {enablePremiumProposals} = useEnableFeatures();
  const showPremiumTag = enablePremiumProposals && isPremium;

  const height = widthWithPadding * (16 / 9) - 36;

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < mediaLength - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleOnLoad = (data: any) => {
    setMediaDuration(data.duration);
  };

  const handlePause = (pause: boolean) => {
    setIsMediaPaused(pause);
  };

  return (
    <View
      style={tw`h-[${height}px] w-[${widthWithPadding}px] overflow-hidden mb-7.5 rounded-[20px]`}>
      <StoryMedia
        width={widthWithPadding}
        height={height}
        mediaUri={mediaUri}
        mediaType={mediaType}
        onLoad={handleOnLoad}
        onPrev={handlePrev}
        onNext={handleNext}
        onPause={handlePause}
        mediaDefaultDuration={mediaDefaultDuration}
      />
      <LinearGradient
        colors={['rgba(0, 0, 0, 0.6)', 'rgba(0, 0, 0, 0)']}
        style={tw`absolute left-0 right-0 top-0 h-[150px]`}
      />
      <View style={tw`absolute top-4 left-6 right-6`}>
        <CurrentImageIndicator
          onProgressEnd={handleNext}
          totalIndicators={mediaLength}
          currentIndex={currentIndex}
          mediaDuration={mediaDuration}
          isMediaPaused={isMediaPaused}
        />
      </View>
      <View style={tw`absolute left-[10px] right-[10px] top-6`}>
        <SocialMediaPost.Header
          showCloseButton={true}
          showTime={true}
          foregroundColor="white"
          showPremiumTag={showPremiumTag}
        />
      </View>
      <StoryPreviewFooter />
    </View>
  );
}
