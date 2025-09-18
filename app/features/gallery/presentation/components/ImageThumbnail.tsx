import tw from 'styles';
import {ThumbnailProps} from './GalleryThumbnail';
import OptimizedImage from '@app/common/components/OptimizedImage';

export default function ImageThumbnail({source}: Readonly<ThumbnailProps>) {
  return (
    <OptimizedImage
      style={tw`w-full h-full`}
      source={source}
      resizeMode="cover"
      size="medium"
    />
  );
}
