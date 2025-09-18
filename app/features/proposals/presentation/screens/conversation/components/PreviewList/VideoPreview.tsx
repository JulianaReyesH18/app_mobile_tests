import {View, TouchableOpacity} from 'react-native';
import React from 'react';
import {PreviewItemProps} from './types';
import tw from 'styles';
import RoundedCloseIcon from '@app/common/components/icons/RoundedCloseIcon';
import FillCloseIcon from '@app/common/components/icons/FillCloseIcon';

export default function VideoPreview({
  fileName,
  onRemove,
}: Readonly<PreviewItemProps>) {
  return (
    <View style={tw`self-start`}>
      <TouchableOpacity
        style={[tw`absolute rounded-full z-99 -top-2 -right-2.5`]}
        onPress={() => onRemove(fileName)}>
        <FillCloseIcon />
      </TouchableOpacity>
      <View
        style={tw`w-[56px] h-[56px] flex items-center justify-center bg-gray rounded-lg `}>
        <RoundedCloseIcon color={'white'} />
      </View>
    </View>
  );
}
