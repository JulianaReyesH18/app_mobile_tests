import React, {useState} from 'react';
import {View, TouchableOpacity, Image, ViewStyle} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import CheckIcon from '@app/common/components/icons/CheckIcon';
import {getImageAspectRatio} from '@app/common/utils/ImageUtils';

export interface RadioButtonProps {
  label?: string;
  value: string;
  selected: boolean;
  onPress: (value: string) => void;
  span?: 1 | 2;
  coverImage?: string;
  style?: ViewStyle;
  disabled?: boolean;
  listType?: 'flat' | 'cover';
}

const DEFAULT_COVER_IMAGE_ASPECT_RATIO = '16/11';

const RadioButton: React.FC<RadioButtonProps> = ({
  label,
  value,
  selected,
  onPress,
  span = 1,
  coverImage,
  style,
  disabled = false,
  listType = 'flat',
}) => {
  const [coverAspectRatio, setCoverAspectRatio] = useState<string>(
    DEFAULT_COVER_IMAGE_ASPECT_RATIO,
  );

  const colSpan = span === 1 ? '48.5%' : '100%';
  const selectedButtonState = selected && tw`bg-primaryBase border-0`;

  const handlePress = () => {
    if (disabled) return;
    onPress(value);
  };

  return (
    <TouchableOpacity
      style={[
        tw`bg-white rounded-xl px-1 items-center justify-between border-2 border-graySecondary min-h-10`,
        listType === 'cover' ? tw`pt-1 pb-2` : tw`py-2`,
        disabled && tw`opacity-50`,
        {width: colSpan},
        style,
      ]}
      onPress={handlePress}
      activeOpacity={disabled ? 1 : 0.8}
      disabled={disabled}>
      <View style={tw`w-full`}>
        {coverImage && (
          <Image
            source={{uri: coverImage}}
            style={tw`w-full aspect-${coverAspectRatio} rounded-lg mb-2`}
            resizeMode="cover"
            onLoad={() => {
              getImageAspectRatio(coverImage).then(aspectRatio => {
                setCoverAspectRatio(aspectRatio);
              });
            }}
          />
        )}
      </View>
      <View style={tw`flex-row items-center justify-between w-full px-2 py-1`}>
        {label && (
          <OrbidiText text={label} style={tw`text-black font-geistMedium`} />
        )}
        <View
          style={[
            tw`w-8 h-8 rounded-full border-2 border-softBlue bg-white items-center justify-center`,
            selectedButtonState,
          ]}>
          {selected && <CheckIcon height={20} width={20} />}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default RadioButton;
