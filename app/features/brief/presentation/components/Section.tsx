import React from 'react';
import {View, Image, TouchableOpacity} from 'react-native';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import tw from 'styles';
import {Icon} from 'react-native-paper';

interface SectionProps {
  title: string;
  description: string;
  imageUrl: string;
  ctaLabel: string;
  onCtaPress: () => void;
  onGoBack: () => void;
}

const Section: React.FC<SectionProps> = ({
  title,
  description,
  imageUrl,
  ctaLabel,
  onCtaPress,
  onGoBack,
}) => {
  return (
    <View style={tw`flex-1 bg-background justify-between items-center px-4`}>
      <TouchableOpacity
        style={[{transform: [{rotate: '180deg'}]}, tw`pl-3 mr-auto`]}
        onPress={onGoBack}>
        <Icon source="arrow-right" size={24} color="black" />
      </TouchableOpacity>
      <View style={tw`flex-1 justify-center items-center w-full`}>
        <Image
          source={{
            uri: imageUrl,
          }}
          style={tw`w-94 min-h-84 mb-4`}
          resizeMode="contain"
        />
        <OrbidiText
          text={title}
          style={tw`text-3xl leading-8 font-geistSemiBold tracking-tight text-center px-4`}
        />
        <OrbidiText
          text={description}
          style={tw`text-base text-textSoft leading-6 font-geistRegular tracking-0 text-center mt-5`}
        />
      </View>
      <View style={tw`w-full mb-4`}>
        <PrimaryButton
          text={ctaLabel}
          onPress={onCtaPress}
          containerStyle={tw`w-full`}
        />
      </View>
    </View>
  );
};

export default Section;
