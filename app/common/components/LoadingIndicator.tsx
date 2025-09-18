import OrbidiIsotype from '@app/common/components/OrbidiIsotype';
import React from 'react';
import {View} from 'react-native';
import tw from 'styles';
import OrbidiText from './OrbidiText';

type Props = {
  text?: string;
};

const LoadingIndicator = ({text}: Props) => {
  return (
    <View
      style={tw`absolute bg-background h-full w-full flex justify-center items-center z-1`}>
      <OrbidiIsotype />
      <OrbidiText
        text={text}
        style={tw`text-titlePrimary text-center mt-24px text-2xl`}
      />
    </View>
  );
};

export default LoadingIndicator;
