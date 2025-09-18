import React from 'react';
import {Text, View} from 'react-native';
import tw from 'styles';

const SeparatorLineDate = ({date}: {date: string}) => {
  return (
    <View style={tw`flex-row items-center px-6 gap-2`}>
      <View style={tw`flex-1 h-[1px] bg-gray`} />
      <Text style={tw`text-3 font-geistMedium text-gray capitalize`}>
        {date}
      </Text>
      <View style={tw`flex-1 h-[1px] bg-gray`} />
    </View>
  );
};

export {SeparatorLineDate};
