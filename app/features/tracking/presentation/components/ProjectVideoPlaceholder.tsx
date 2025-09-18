import PlayIcon from '@app/common/components/icons/PlayIcon';
import {Image, Pressable, View} from 'react-native';
import tw from 'styles';

interface ProjectVideoPlaceholderProps {
  onPress?: () => void;
}

export default function ProjectVideoPlaceholder({
  onPress,
}: ProjectVideoPlaceholderProps) {
  return (
    <Pressable
      onPress={onPress}
      style={tw`w-full aspect-16/9 rounded-md overflow-hidden`}>
      <Image
        source={require('@assets/images/tracking_video_preview.png')}
        style={tw`w-full h-full`}
      />
      <View
        style={[
          tw`absolute top-1/2 left-1/2`,
          {transform: [{translateX: -16}, {translateY: -16}]},
        ]}>
        <PlayIcon />
      </View>
    </Pressable>
  );
}
