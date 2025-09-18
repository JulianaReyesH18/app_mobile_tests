import {Image, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {PreviewItemProps} from './types';
import tw from 'styles';
import FillCloseIcon from '@app/common/components/icons/FillCloseIcon';

export default function ImagePreview({
  thumbnailUrl,
  fileName,
  onRemove,
}: Readonly<PreviewItemProps>) {
  return (
    <View style={tw`w-12 h-12 items-center justify-end`}>
      <TouchableOpacity
        style={tw`absolute z-1 rounded-full -top-4 -right-2.5`}
        onPress={() => onRemove(fileName)}>
        <FillCloseIcon />
      </TouchableOpacity>
      <View style={tw``}>
        <Image
          src={thumbnailUrl}
          style={tw`w-[56px] h-[56px] rounded-lg overflow-hidden`}
          resizeMode="cover"
        />
      </View>
    </View>
  );
}
