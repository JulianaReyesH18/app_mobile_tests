import PlayIcon from '@app/common/components/icons/PlayIcon';
import {useFocusEffect} from '@react-navigation/native';
import {useState} from 'react';
import {Pressable, StyleProp, View, ViewStyle} from 'react-native';
import Video, {ReactVideoProps, VideoRef} from 'react-native-video';
import tw from 'styles';

interface VideoPlayerProps extends ReactVideoProps {
  uri: string;
  videoRef: React.RefObject<VideoRef>;
  containerStyle?: StyleProp<ViewStyle>;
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
  autoplay?: boolean;
  onPress?: (isPaused: boolean) => void;
  disablePlayIcon?: boolean;
}

export default function VideoPlayer({
  uri,
  videoRef,
  containerStyle,
  onLoad,
  onProgress,
  autoplay,
  onPress,
  disablePlayIcon,
  ...props
}: Readonly<VideoPlayerProps>) {
  const [isFocused, setIsFocused] = useState(false);
  const [isPaused, setIsPaused] = useState(!autoplay);

  useFocusEffect(() => {
    setIsFocused(true);

    return () => {
      setIsFocused(false);
    };
  });

  if (!isFocused) {
    return null;
  }

  const handlePressVideo = () => {
    if (disablePlayIcon) return;

    setIsPaused(prev => !prev);
    onPress && onPress(isPaused);
  };

  return (
    <Pressable
      style={[containerStyle, tw`relative`]}
      onPress={handlePressVideo}>
      <Video
        source={{
          uri: uri,
        }}
        ref={videoRef}
        onProgress={onProgress}
        onError={() => null}
        onLoad={onLoad}
        style={{
          width: '100%',
          height: '100%',
        }}
        resizeMode="cover"
        paused={isPaused}
        {...props}
      />
      {isPaused && !disablePlayIcon && (
        <View
          style={[
            tw`absolute top-1/2 left-1/2`,
            {transform: [{translateX: -16}, {translateY: -16}]},
          ]}>
          <PlayIcon />
        </View>
      )}
    </Pressable>
  );
}
