import {Text, StyleProp, ViewStyle, TextStyle} from 'react-native';
import React from 'react';
import tw from 'styles';
import {TextProps} from 'react-native';

interface OrbidiTextProps extends TextProps {
  style?: TextStyle;
  containerStyle?: StyleProp<ViewStyle>;
  text?: string;
  adjustsFontSizeToFit?: boolean;
  numberOfLines?: number;
  children?: React.ReactNode;
}

const OrbidiText = React.forwardRef<Text, OrbidiTextProps>(
  (
    {text, style, adjustsFontSizeToFit, numberOfLines, children, ...props},
    ref,
  ) => {
    return (
      <Text
        ref={ref}
        style={[
          tw`flex-row font-geistRegular text-base tracking-tight text-14px text-textPrimary`,
          style,
        ]}
        adjustsFontSizeToFit={adjustsFontSizeToFit}
        numberOfLines={numberOfLines}
        {...props}>
        {text ?? ''}
        {children}
      </Text>
    );
  },
);

export default OrbidiText;
