import React from 'react';
import {TouchableOpacity, Text} from 'react-native';
import tw from 'styles';

interface DemoActionButtonProps {
  label: string;
  variant: 'primary' | 'secondary' | 'text';
  onPress: () => void;
}

const stylesMap: Record<
  DemoActionButtonProps['variant'],
  {button: string; text: string}
> = {
  primary: {
    button: 'rounded-1.5 px-3 py-2.5 bg-white justify-center items-center mx-1',
    text: 'text-copilotBlue',
  },
  secondary: {
    button:
      'rounded-1.5 border border-white px-3 py-2.5 bg-transparent justify-center items-center mx-1',
    text: 'text-white',
  },
  text: {
    button: 'bg-transparent justify-center items-center mx-1',
    text: 'text-white',
  },
};

export const DemoActionButton: React.FC<DemoActionButtonProps> = ({
  label,
  variant,
  onPress,
}) => {
  const baseTextStyle = 'font-geistMedium text-sm text-center';
  const {button, text} = stylesMap[variant];

  return (
    <TouchableOpacity
      style={tw`${button}`}
      onPress={onPress}
      activeOpacity={0.8}>
      <Text style={tw`${baseTextStyle} ${text}`}>{label}</Text>
    </TouchableOpacity>
  );
};
