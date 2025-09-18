import AppBar from '@app/common/components/AppBar';
import PauseIcon from '@app/common/components/icons/PauseIcon';
import PlayIcon from '@app/common/components/icons/PlayIcon';
import VideoPlayer from '@app/common/components/VideoPlayer';
import {screenWidth} from '@app/common/constants/deviceConstants';
import TrackingScreenRouteConstants, {
  TrackingStackParamList,
} from '@app/common/navigation/tracking_stack_navigator/types';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import React, {useEffect, useRef, useState} from 'react';
import {Pressable, SafeAreaView, View} from 'react-native';
import {Bar as ProgressBar} from 'react-native-progress';
import {VideoRef} from 'react-native-video';
import tw from 'styles';

type VideoPlayerScreenProps = NativeStackScreenProps<
  TrackingStackParamList,
  TrackingScreenRouteConstants.VideoPlayerScreen
>;

const PLAY_ICON_SIZE = 32;
const PLAY_BAR_GAP = 16;
const PLAY_BAR_PADDING = 24;
const PLAY_BAR_WIDTH =
  screenWidth - PLAY_BAR_GAP - PLAY_ICON_SIZE - PLAY_BAR_PADDING * 2;

export default function VideoPlayerScreen({
  route: {
    params: {videoUrl, title},
  },
}: VideoPlayerScreenProps) {
  const videoRef = useRef<VideoRef>(null);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [videoLength, setVideoLength] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPLaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (videoLength !== 0 && currentTime !== 0) {
      const currentProgressTime = currentTime / videoLength;
      setCurrentProgress(currentProgressTime);
    }
  }, [currentTime, videoLength]);

  const handleOnLoad = (videoData: Readonly<{duration: number}>) => {
    setVideoLength(videoData.duration);
  };

  const handleProgress = (
    e: Readonly<{
      currentTime: number;
    }>,
  ) => {
    if (e.currentTime === 0) return;

    setCurrentTime(e.currentTime);
  };

  const handleTogglePlay = () => {
    setIsPlaying(() => {
      if (isPLaying) {
        videoRef.current?.pause();
      } else {
        videoRef.current?.resume();
      }

      return !isPLaying;
    });
  };

  return (
    <SafeAreaView style={tw`bg-black h-full`}>
      <AppBar
        title={title}
        showOrbidiIsotype={false}
        theme="dark"
        leadingIcon="close"
      />
      <View style={tw`relative max-w-full flex-1 aspect-9/16`}>
        <VideoPlayer
          uri={videoUrl}
          videoRef={videoRef}
          containerStyle={tw`max-w-full h-full aspect-9/16 overflow-hidden`}
          autoplay
          onError={e => console.log('error', e)}
          onLoad={handleOnLoad}
          onProgress={handleProgress}
          onEnd={() => setCurrentTime(videoLength)}
          repeat
          disablePlayIcon
          ignoreSilentSwitch="ignore"
        />
        <View
          style={tw`absolute w-full bottom-0 p-${PLAY_BAR_PADDING}px flex flex-row items-center justify-between`}>
          <Pressable onPress={handleTogglePlay}>
            {isPLaying ? (
              <PauseIcon width={PLAY_ICON_SIZE} height={PLAY_ICON_SIZE} />
            ) : (
              <PlayIcon width={PLAY_ICON_SIZE} height={PLAY_ICON_SIZE} />
            )}
          </Pressable>

          <ProgressBar
            progress={currentProgress}
            width={PLAY_BAR_WIDTH}
            borderWidth={0}
            style={tw`rounded-2`}
            color={tw.color('white')}
            unfilledColor={tw.color('textPrimary')!}
            height={8}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
