import {View, TouchableOpacity} from 'react-native';
import React from 'react';
import {FilePreviewItemProps} from './types';
import PdfFilleIcon from '@app/common/components/icons/PdfFileIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import FillCloseIcon from '@app/common/components/icons/FillCloseIcon';
import DocFileIcon from '@app/common/components/icons/DocFileIcon';
import PptxFileIcon from '@app/common/components/icons/PptxFileIcon';
import XlsxFileIcon from '@app/common/components/icons/XlsxFileIcon';
import FileUtils from '@app/common/utils/FileUtils';
import tw from 'styles';

const extensionToIconMap: Record<string, React.ReactNode> = {
  doc: <DocFileIcon />,
  docx: <DocFileIcon />,
  pdf: <PdfFilleIcon />,
  xlsx: <XlsxFileIcon />,
  pptx: <PptxFileIcon />,
};

export default function FilePreview({
  onRemove,
  fileExtension,
  fileName,
  size,
}: Readonly<FilePreviewItemProps>) {
  const IconComponent = extensionToIconMap[fileExtension];
  const getFileSize = () => {
    return `${FileUtils.byteToMB(size).toPrecision(1)} MB`;
  };
  return (
    <View
      style={[
        tw` h-[56px] relative flex-row items-center rounded-lg px-3`,
        {backgroundColor: '#F4F4F4'},
      ]}>
      {IconComponent}
      <TouchableOpacity
        style={[tw`absolute z-1 rounded-full -top-2.5 -right-2.5`]}
        onPress={() => onRemove(fileName)}>
        <FillCloseIcon />
      </TouchableOpacity>
      <View style={[tw`ml-3 -gap-1`]}>
        <View style={tw`w-20`}>
          <OrbidiText
            text={fileName}
            style={tw`font-500 m-0 p-0`}
            numberOfLines={1}
          />
        </View>
        <OrbidiText text={getFileSize()} style={tw`font-500 `} />
      </View>
    </View>
  );
}
