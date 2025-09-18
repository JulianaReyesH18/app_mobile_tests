import React from 'react';
import {View} from 'react-native';
import tw from 'styles';
import ReelVideoPreview from './ReelVideoPreview';

const SingleVideoPreviewCard = () => {
  return (
    <View style={tw`flex-1 mb-7.5`}>
      <ReelVideoPreview mode="view" />
    </View>
  );
};

export default SingleVideoPreviewCard;
