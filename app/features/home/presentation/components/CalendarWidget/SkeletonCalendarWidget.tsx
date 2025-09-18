import {View} from 'react-native';
import React from 'react';
import {Skeleton} from '@rneui/base';
import tw from 'styles';

const SkeletonDay = () => {
  return (
    <View style={tw`items-center p-1 rounded-xl bg-secondaryGray`}>
      <Skeleton width={20} height={20} style={tw`mb-1`} />
      <View style={tw`items-center bg-white rounded-lg py-2 px-1`}>
        <Skeleton width={30} height={20} style={tw`mb-1`} />
        <Skeleton width={25} height={18} style={tw`rounded-full`} />
      </View>
    </View>
  );
};

const SkeletonWeek = () => {
  return (
    <View style={tw`flex-row justify-around`}>
      {Array.from({length: 7}).map((_, index) => (
        <SkeletonDay key={index} />
      ))}
    </View>
  );
};

function SkeletonCalendarWidget() {
  return (
    <View style={tw`gap-1`}>
      <Skeleton width={140} height={14} style={tw`ml-1 mb-2`} />
      <SkeletonWeek />
    </View>
  );
}

export default SkeletonCalendarWidget;
