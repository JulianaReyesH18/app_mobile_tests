import React, {useState} from 'react';
import {ActivityIndicator} from 'react-native';
import Pdf from 'react-native-pdf';
import tw from 'styles';
import OptimizedVideo from '@app/common/components/OptimizedVideo';
import OptimizedImage from '@app/common/components/OptimizedImage';
import {GalleryFile} from '@app/features/gallery/domain/entities/GalleryEntities';

interface GalleryPreviewProps {
  file: GalleryFile;
}

type MediaDimensions = {
  width: number;
  height: number;
};

const DEFAULT_ASPECT_RATIO = 9 / 16;

export default function GalleryPreview({file}: Readonly<GalleryPreviewProps>) {
  const [mediaDimensions, setMediaDimensions] = useState<MediaDimensions>();
  const [isLoading, setIsLoading] = useState(false);
  const fileType = file.type;
  const isImage = fileType === 'img';
  const isVideo = fileType === 'video';
  const isPDF = fileType === 'pdf';

  const mediaContainerStyle = tw`max-w-full aspect-${
    mediaDimensions
      ? mediaDimensions.width / mediaDimensions.height
      : DEFAULT_ASPECT_RATIO
  } rounded-2 overflow-hidden`;

  return (
    <>
      {isLoading && (
        <ActivityIndicator
          style={tw`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`}
        />
      )}
      {isImage && (
        <OptimizedImage
          style={mediaContainerStyle}
          source={file.content}
          onLoadStart={() => setIsLoading(true)}
          onLoad={({
            nativeEvent: {
              source: {width, height},
            },
          }) => {
            setMediaDimensions({width, height});
            setIsLoading(false);
          }}
        />
      )}
      {isVideo && (
        <OptimizedVideo
          style={mediaContainerStyle}
          source={file.content}
          onLoadStart={() => setIsLoading(true)}
          onLoad={e => {
            const {width, height} = e.naturalSize;
            setMediaDimensions({width, height});
            setIsLoading(false);
          }}
        />
      )}
      {isPDF && (
        <Pdf
          trustAllCerts={false}
          source={{uri: file.content}}
          style={tw`flex-1 rounded-2`}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          onLoadProgress={() => {
            setIsLoading(true);
          }}
          onLoadComplete={() => setIsLoading(false)}
        />
      )}
    </>
  );
}
