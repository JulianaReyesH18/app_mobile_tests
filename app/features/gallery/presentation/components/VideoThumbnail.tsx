import OptimizedVideo from '@app/common/components/OptimizedVideo';
import {View} from 'react-native';
import tw from 'styles';
import GalleryPlayIcon from '@app/common/components/icons/GalleryPlayIcon';
import {ThumbnailProps} from './GalleryThumbnail';

export default function VideoThumbnail({source}: Readonly<ThumbnailProps>) {
  return (
    <>
      <OptimizedVideo
        source={source}
        style={tw`h-full w-full`}
        resizeMode="cover"
        paused
        muted
        size="small"
      />
      <View style={tw`absolute w-full h-full items-center justify-center`}>
        <GalleryPlayIcon style={tw``} opacity={0.5} />
      </View>
    </>
  );
}
