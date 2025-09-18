import React from 'react';
import {
  TouchableOpacity,
  ViewStyle,
  StyleProp,
  TouchableOpacityProps,
} from 'react-native';

const TouchableButton = ({
  style = {},
  children,
  ...props
}: {
  iconName?: string;
  iconSize?: number;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
} & TouchableOpacityProps) => {
  return (
    <TouchableOpacity style={style} {...props}>
      {children && children}
    </TouchableOpacity>
  );
};

export {TouchableButton};
