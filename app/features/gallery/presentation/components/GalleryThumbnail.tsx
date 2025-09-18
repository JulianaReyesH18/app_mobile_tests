import {Pressable, ViewStyle} from 'react-native';
import tw from 'styles';
import {GalleryFile} from '@app/features/gallery/domain/entities/GalleryEntities';
import ImageThumbnail from './ImageThumbnail';
import VideoThumbnail from './VideoThumbnail';
import PDFThumbnail from './PDFThumbnail';

export interface ThumbnailProps {
  source: string;
}

interface GalleryThumbnailProps {
  file: GalleryFile;
  onPress?: () => void;
  containerStyle?: ViewStyle;
}

const THUMBNAIL_COMPONENTS = {
  img: ImageThumbnail,
  video: VideoThumbnail,
  pdf: PDFThumbnail,
};

export default function GalleryThumbnail({
  file,
  onPress,
  containerStyle,
}: Readonly<GalleryThumbnailProps>) {
  const ThumbnailComponent = THUMBNAIL_COMPONENTS[file.type];

  return (
    <Pressable
      onPress={onPress}
      style={[tw`w-30 h-30 rounded-2 overflow-hidden`, containerStyle]}>
      <ThumbnailComponent source={file.content} />
    </Pressable>
  );
}
