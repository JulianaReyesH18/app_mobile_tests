import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
import tw from 'styles';
import PdfFileIcon from '@app/common/components/icons/PdfFileIcon';
import {getPdfThumbnailFromUrl} from '@app/common/utils/PDFUtils';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import {ThumbnailProps} from './GalleryThumbnail';
import ImageThumbnail from './ImageThumbnail';

export default function PDFThumbnail({source}: Readonly<ThumbnailProps>) {
  const [thumbnail, setThumbnail] = useState<string>();
  const {enablePdfThumbnail} = useEnableFeatures();

  useEffect(() => {
    async function getThumbnailUri() {
      const uri = await getPdfThumbnailFromUrl(source, source);

      if (uri) {
        setThumbnail(uri);
      }
    }

    enablePdfThumbnail && getThumbnailUri();
  }, [source, enablePdfThumbnail]);

  const showPdfThumbnail = enablePdfThumbnail && thumbnail;

  return (
    <View
      style={[
        tw`w-full h-full items-center justify-center rounded-2 bg-white border border-textInputBorder overflow-hidden`,
      ]}>
      {showPdfThumbnail ? (
        <>
          <ImageThumbnail source={thumbnail} />
          <View style={tw`absolute w-full h-full items-end justify-end p-2`}>
            <PdfFileIcon width={24} height={24} />
          </View>
        </>
      ) : (
        <PdfFileIcon width={55} height={55} />
      )}
    </View>
  );
}
