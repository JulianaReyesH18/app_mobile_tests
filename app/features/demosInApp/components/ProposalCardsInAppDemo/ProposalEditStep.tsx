import {View} from 'react-native';
import React from 'react';
import tw from 'styles';

export const ProposalEditStep = ({children}: {children: React.ReactNode}) => {
  return (
    <View
      style={tw`w-full h-full absolute top-0 left-0 right-0 z-10 bg-[#000000b3]`}>
      {children}
    </View>
  );
};
