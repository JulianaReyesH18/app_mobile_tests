import {useIsFocused} from '@react-navigation/native';
import React from 'react';
import {RefObject} from 'react';
import {ReactVideoProps, VideoRef} from 'react-native-video';
import tw from 'styles';

import OptimizedVideo from '@app/common/components/OptimizedVideo';
import {VideoSize} from '@app/common/utils/VideoUtils';

export type VideoPlayerProps = {
  videoRef: RefObject<VideoRef>;
  uri: string;
  videoSize?: VideoSize;
  styles?: any;
  paused?: boolean;
  onProgress?: (
    e: Readonly<{
      currentTime: number;
      playableDuration: number;
      seekableDuration: number;
    }>,
  ) => void;
  onLoad?: (
    e: Readonly<{
      duration: number;
    }>,
  ) => void;
  muted?: boolean;
} & Omit<ReactVideoProps, 'source'>;

const ProposalCardVideo = ({
  videoRef,
  uri,
  onProgress,
  onLoad,
  muted = false,
  paused = false,
  videoSize = 'reduced',
  ...params
}: VideoPlayerProps) => {
  const isFocus = useIsFocused();

  return isFocus ? (
    <OptimizedVideo
      source={uri}
      size={videoSize}
      ref={videoRef}
      onProgress={onProgress}
      onLoad={onLoad}
      style={tw`w-full`}
      resizeMode="cover"
      paused={paused}
      muted={muted}
      {...params}
    />
  ) : null;
};

export default ProposalCardVideo;
