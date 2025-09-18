import React from 'react';
import {Pressable, PressableProps, StyleProp, ViewStyle} from 'react-native';
import tw from 'styles';

type SafePressableProps = {
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
} & PressableProps;

const SafePressable: React.FC<SafePressableProps> = ({
  children,
  style,
  ...props
}) => {
  return (
    <Pressable style={[tw`w-10.5 h-10.5`, style]} {...props}>
      {children}
    </Pressable>
  );
};

export default SafePressable;
