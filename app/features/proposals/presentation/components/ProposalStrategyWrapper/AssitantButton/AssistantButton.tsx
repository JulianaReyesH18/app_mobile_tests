import React from 'react';
import {Image, TouchableOpacity} from 'react-native';
import tw from 'styles';

type AssistantButtonProps = {
  onPress?: (() => void) | undefined;
  style?: any;
};
const AssistantButton = ({onPress, style}: AssistantButtonProps) => {
  return (
    <TouchableOpacity
      style={[
        tw`bg-white flex h-12 rounded-3xl w-14 border-lightGrayBorderColor flex items-center justify-center border`,
        style,
      ]}
      onPress={onPress}>
      <>
        <Image
          source={require('@assets/images/avatar-assistant.png')}
          style={{
            width: 42,
            height: 42,
            resizeMode: 'contain',
            top: 2,
          }}
        />
        <Image
          source={require('@assets/images/stars.svg')}
          style={{
            width: 12,
            height: 12,
            resizeMode: 'contain',
            position: 'absolute',
            top: 10,
            right: 10,
          }}
        />
      </>
    </TouchableOpacity>
  );
};

export default AssistantButton;
