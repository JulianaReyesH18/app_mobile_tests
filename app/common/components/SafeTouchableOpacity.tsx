import React from 'react';
import {
  TouchableOpacityProps,
  StyleProp,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import tw from 'styles';

type SafeTouchableOpacityProps = {
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
} & TouchableOpacityProps;

const SafeTouchableOpacity: React.FC<SafeTouchableOpacityProps> = ({
  children,
  style,
  ...props
}) => {
  return (
    <TouchableOpacity style={[tw`w-10.5 h-10.5`, style]} {...props}>
      {children}
    </TouchableOpacity>
  );
};

export default SafeTouchableOpacity;
