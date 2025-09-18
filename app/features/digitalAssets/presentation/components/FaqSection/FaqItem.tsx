import {Image, TouchableOpacity, View} from 'react-native';
import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import tw from 'styles';

interface FaqItemProps {
  question: string;
  onPress: () => void;
  isLast?: boolean;
}

export default function FaqItem({
  question,
  onPress,
  isLast = false,
}: FaqItemProps) {
  return (
    <View>
      <TouchableOpacity
        style={tw`flex-row items-center justify-between ${
          isLast ? 'pt-4 pb-1' : 'py-4'
        }`}
        onPress={onPress}
        activeOpacity={0.7}>
        <OrbidiText
          text={question}
          style={tw`text-sm text-darkBlueGray flex-1`}
        />

        <Image
          source={require('@assets/icons/send-outline-icon.png')}
          style={tw`w-6 h-6`}
        />
      </TouchableOpacity>
      {!isLast && <View style={tw`h-px bg-lightGrayBackgroundAlt`} />}
    </View>
  );
}
