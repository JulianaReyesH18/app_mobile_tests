import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import AlternativeButton from '@app/features/proposals/presentation/components/ProposalCard/AlternativeButton';
import {StyleProp, View, ViewStyle} from 'react-native';
import tw from 'styles';
import {ShadowProps} from 'react-native-shadow-2';

interface ButtonStyles {
  pressableStyle: StyleProp<ViewStyle>;
  linearGradientStyle: StyleProp<ViewStyle>;
  shadowProps: Partial<ShadowProps>;
  theme: 'dark' | 'light';
}

const sharedStyles = {
  roundedStyle: (isSelected: boolean, isLeft: boolean) =>
    isLeft
      ? tw`rounded-l-md rounded-r-none ${isSelected ? 'bg-black' : 'bg-white'}`
      : tw`rounded-r-md rounded-l-none ${isSelected ? 'bg-black' : 'bg-white'}`,
  baseShadow: {distance: 1},
};

const getButtonStyles = (isSelected: boolean): ButtonStyles => {
  return isSelected
    ? {
        pressableStyle: tw`border-0`,
        linearGradientStyle: tw`py-1.25`,
        shadowProps: {...sharedStyles.baseShadow, offset: [0, 0]},
        theme: 'dark',
      }
    : {
        pressableStyle: tw`border py-0`,
        linearGradientStyle: tw`py-1.25`,
        shadowProps: {...sharedStyles.baseShadow, offset: [0, 1]},
        theme: 'light',
      };
};

interface TabButtonProps {
  text: string;
  isSelected: boolean;
  onPress: () => void;
  left?: boolean;
  fullWidth?: boolean;
}

const TabButton = ({
  text,
  isSelected,
  onPress,
  left = false,
  fullWidth = false,
}: TabButtonProps) => {
  const buttonProps = getButtonStyles(isSelected);
  const roundedStyle = sharedStyles.roundedStyle(isSelected, left);

  return (
    <AlternativeButton
      content={
        <View style={tw`w-full justify-center items-center`}>
          <OrbidiText
            text={text}
            style={tw`text-${
              isSelected ? 'white' : 'black'
            } text-3.25 font-geistMedium`}
          />
        </View>
      }
      pressableStyle={[buttonProps.pressableStyle, roundedStyle]}
      linearGradientStyle={[buttonProps.linearGradientStyle, roundedStyle]}
      ShadowProps={buttonProps.shadowProps}
      theme={buttonProps.theme}
      onPress={onPress}
      fullWidth={fullWidth}
    />
  );
};

export default TabButton;
