import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  Dimensions,
  SafeAreaView,
  Pressable,
  GestureResponderEvent,
} from 'react-native';
import {
  PanGestureHandler,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import {useOnboardingVideoTutorials} from '../hooks/useOnboardingVideoTutorials';
import CurrentImageIndicator from '@app/features/proposals/presentation/screens/preview/StoryProposalPreview/components/CurrentImageIndicator';

import tw from 'styles';

import Video, {OnLoadData} from 'react-native-video';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {StackNavigation} from '@app/common/navigation/types';
import {useNavigation} from '@react-navigation/native';
import useAppStorage, {AppStorageKeys} from '@app/common/hooks/useAppStorage';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import useMyData from '@app/features/users/presentation/hooks/useMyData';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import {useBriefStore} from '../../../brief/presentation/stores/briefStore';
import {DemoStorageValue} from '../../constants/steps';
import {useTranslation} from 'react-i18next';

const {width: screenWidth} = Dimensions.get('window');
const horizontalPadding = 32;
const widthWithPadding = screenWidth - horizontalPadding;

const DEFAULT_MEDIA_DURATION = 5000;
const SWIPE_THRESHOLD = 50;

export default function VideoTutorialScreen() {
  const {t} = useTranslation();
  const {selectedAccount} = useSelectedAccount();
  const {enableInAppBrief} = useEnableFeatures();
  const {isCompleted: isBriefCompleted} = useBriefStore();
  const [_hasCompletedOnboardingVideos, setHasCompletedOnboardingVideos] =
    useAppStorage<DemoStorageValue>(
      AppStorageKeys.HasCompletedOnboardingVideos,
      {},
    );

  const {trackEvent} = useEventTrack();
  const {user} = useMyData();
  const hasReportedFirstVideoRef = useRef(false);

  const {loading, tutorials} = useOnboardingVideoTutorials();

  const [videoDimensions, setVideoDimensions] = useState({
    width: 9,
    height: 16,
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [mediaDuration, setMediaDuration] = useState(DEFAULT_MEDIA_DURATION);
  const [isMediaPaused, setIsMediaPaused] = useState(false);

  const {navigate} = useNavigation<StackNavigation>();

  useEffect(() => {
    const isFirstVideo = currentIndex === 0;

    if (!tutorials || tutorials.length === 0 || !user || !isFirstVideo) {
      return;
    }

    if (!hasReportedFirstVideoRef.current) {
      trackEvent('inAppDemos.demoVideoStarted', {
        user_id: user.id,
        source: 'login',
        video_id: tutorials[currentIndex].id,
      });

      hasReportedFirstVideoRef.current = true;
    }
  }, [currentIndex, trackEvent, tutorials, user]);

  if (loading || !tutorials?.length) {
    return (
      <View style={tw`flex-1 justify-center items-center`}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const handleOnLoad = (data: OnLoadData) => {
    if (data) {
      const naturalSize = data.naturalSize;
      setVideoDimensions({
        width: naturalSize.width,
        height: naturalSize.height,
      });

      const duration =
        Math.floor(data.duration) * 1000 || DEFAULT_MEDIA_DURATION;

      setMediaDuration(duration);
    } else {
      setMediaDuration(DEFAULT_MEDIA_DURATION);
    }

    setIsMediaPaused(false);
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const redirectOnComplete = () => {
    const hasBriefCompleted = selectedAccount?.hasBriefCompleted;

    const shouldRedirectToBrief =
      enableInAppBrief && !hasBriefCompleted && !isBriefCompleted;

    if (shouldRedirectToBrief) {
      navigate(ScreenRouteConstants.BriefScreen);
    }
  };

  const handleNext = () => {
    const isLastVideo = currentIndex === tutorials.length - 1;

    if (isLastVideo) {
      user &&
        setHasCompletedOnboardingVideos(prev => ({
          ...prev,
          [user?.id]: true,
        }));
      redirectOnComplete();

      trackEvent('inAppDemos.demoVideoCompleted', {
        user_id: user?.id,
        video_id: tutorials[currentIndex].id,
      });

      return;
    }

    if (currentIndex < tutorials.length - 1) {
      trackEvent('inAppDemos.demoVideoSkipped', {
        user_id: user?.id,
        video_id: tutorials[currentIndex].id,
      });

      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleSwipe = (event: any) => {
    const touchX = event.nativeEvent.translationX;

    if (touchX > SWIPE_THRESHOLD) {
      handlePrev();
    } else if (touchX < -SWIPE_THRESHOLD) {
      handleNext();
    }
  };

  const handlePress = (event: GestureResponderEvent) => {
    const touchX = event.nativeEvent.locationX;

    if (touchX < screenWidth / 2) {
      handlePrev();
    } else {
      handleNext();
    }
  };

  const handlePause = (pause: boolean) => {
    setIsMediaPaused(pause);
  };

  const handleSkip = () => {
    trackEvent('inAppDemos.demoVideoOmitted', {
      user_id: user?.id,
      video_id: tutorials[currentIndex].id,
    });

    user &&
      setHasCompletedOnboardingVideos(prev => ({
        ...prev,
        [user?.id]: true,
      }));

    redirectOnComplete();
  };

  const currentTutorial = tutorials[currentIndex];
  const totalIndicators = tutorials.length;

  return (
    <GestureHandlerRootView style={tw`flex-1`}>
      <PanGestureHandler onEnded={handleSwipe}>
        <Pressable
          onLongPress={() => handlePause(true)}
          onPressOut={() => handlePause(false)}
          onPress={handlePress}
          style={tw`h-full w-full`}>
          <SafeAreaView style={tw`w-[${widthWithPadding}px] mx-auto`}>
            <View style={tw`pt-4.5 relative`}>
              <CurrentImageIndicator
                onProgressEnd={handleNext}
                totalIndicators={totalIndicators}
                currentIndex={currentIndex}
                mediaDuration={mediaDuration}
                isMediaPaused={isMediaPaused}
                barColor={'videoTutorial-barColor'}
                progressColor={'black'}
              />
              <Pressable
                style={tw`ml-auto py-2 px-2 mb-0 leading-4`}
                onPress={handleSkip}>
                <Text style={tw`text-3.75 text-textSoft mt-0`}>
                  {t('common.skip')}
                </Text>
              </Pressable>
              <Text
                style={tw`text-6 text-black font-geistSemiBold mt-0 mb-2`}
                numberOfLines={2}>
                {currentTutorial.title}
              </Text>
              <Text style={tw`text-3.75 text-textSoft mt-3`}>
                {currentTutorial.description}
              </Text>
            </View>
          </SafeAreaView>
          <View
            style={tw`max-w-[${widthWithPadding}px] flex-1 aspect-${
              videoDimensions.width / videoDimensions.height
            } mx-auto mt-6 ios:border-[6px] ios:border-b-0 ios:rounded-tl-11.5 ios:rounded-tr-11.5 ios:overflow-hidden`}>
            <Video
              source={{
                uri: currentTutorial?.video_url ?? '',
                bufferConfig: {
                  minBufferMs: 1000,
                  maxBufferMs: 20000,
                  bufferForPlaybackMs: 500,
                  bufferForPlaybackAfterRebufferMs: 200,
                },
              }}
              style={tw`flex-1 w-full h-full android:aspect-${
                videoDimensions.width / videoDimensions.height
              } mx-auto android:border-[6px] android:border-b-0 rounded-tl-10 rounded-tr-10 overflow-hidden`}
              resizeMode="cover"
              onLoadStart={() => handlePause(true)}
              onLoad={handleOnLoad}
              paused={isMediaPaused}
              controls={false}
            />
          </View>
        </Pressable>
      </PanGestureHandler>
    </GestureHandlerRootView>
  );
}
