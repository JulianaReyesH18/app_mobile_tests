import React, {forwardRef, Ref, useState} from 'react';
import Video, {
  OnVideoErrorData,
  ReactVideoProps,
  VideoRef,
} from 'react-native-video';
import {getOptimizedVideoUri, VideoSize} from '../utils/VideoUtils';

interface OptimizedVideoProps {
  size?: VideoSize;
  source: string;
}

type Props = Readonly<OptimizedVideoProps & Omit<ReactVideoProps, 'source'>>;

const OptimizedVideo = forwardRef<VideoRef, Props>(
  ({size = 'reduced', source, onError, ...rest}, ref: Ref<VideoRef>) => {
    const [error, setError] = useState<boolean>(false);

    const optimizedVideoUri = getOptimizedVideoUri(source, size);

    const handleError = (e: OnVideoErrorData) => {
      onError?.(e);
      setError(true);
    };

    return (
      <Video
        ref={ref}
        source={{uri: error ? source : optimizedVideoUri, shouldCache: true}}
        onError={handleError}
        {...rest}
      />
    );
  },
);

export default OptimizedVideo;
