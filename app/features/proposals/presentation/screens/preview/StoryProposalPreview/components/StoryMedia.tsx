import React, {useEffect, useState} from 'react';
import {
  Image,
  View,
  Pressable,
  GestureResponderEvent,
  Dimensions,
} from 'react-native';
import Video from 'react-native-video';
import tw from 'styles';

interface StoryMediaProps {
  width: number;
  height: number;
  mediaUri?: string;
  mediaDefaultDuration?: number;
  onLoad?: (data: any) => void;
  onEnd?: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  onPause?: (pause: boolean) => void;
  mediaType?: string;
}

const StoryMedia = ({
  width,
  height,
  mediaUri,
  mediaDefaultDuration,
  mediaType,
  onLoad,
  onEnd,
  onPrev,
  onNext,
  onPause,
}: StoryMediaProps) => {
  const [pause, setPause] = useState(true);
  const screenWidth = Dimensions.get('window').width;

  const handlePause = () => {
    setPause(true);
  };

  const handleOut = () => {
    setPause(false);
  };

  const handlePress = (event: GestureResponderEvent) => {
    const touchX = event.nativeEvent.locationX;

    if (touchX < screenWidth / 2 && onPrev) {
      onPrev();
    } else if (onNext) {
      onNext();
    }
  };

  const handleOnLoad = (_data: any) => {
    if (_data) {
      const duration =
        Math.floor(_data.duration) * 1000 || mediaDefaultDuration;
      onLoad?.({..._data, duration});
    } else {
      onLoad?.({duration: mediaDefaultDuration});
    }
    setPause(false);
  };

  useEffect(() => {
    onPause?.(pause);
  }, [pause]);

  if (!mediaUri) {
    return null;
  }

  return (
    <Pressable
      onLongPress={handlePause}
      onPressOut={handleOut}
      onPress={handlePress}>
      <View
        style={tw`w-[${width}px] h-[${height}px] rounded-[20px] overflow-hidden`}>
        {mediaType === 'img' ? (
          <Image
            source={{uri: mediaUri}}
            style={tw`w-[${width}px] h-[${height}px]`}
            resizeMode="cover"
            onLoad={handleOnLoad}
            onLoadEnd={handleOut}
            onLoadStart={handlePause}
          />
        ) : (
          <Video
            source={{uri: mediaUri}}
            style={tw`w-[${width}px] h-[${height}px]`}
            resizeMode="cover"
            onLoadStart={handlePause}
            onLoad={handleOnLoad}
            onEnd={onEnd}
            paused={pause}
          />
        )}
      </View>
    </Pressable>
  );
};

export default StoryMedia;
