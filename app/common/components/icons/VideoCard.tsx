import React from 'react';
import {View} from 'react-native';
import tw from 'styles';
import PlayIcon from './PlayIcon';

interface VideoCardProps {
  styles?: string;
}

const VideoCard = ({styles = ''}: VideoCardProps) => {
  return (
    <View
      style={tw`w-full aspect-9/16 justify-center items-center bg-graySecondary rounded-md ${styles}`}>
      <View
        style={tw`rounded-lg aspect-16/9 w-[30%] bg-textSoft justify-center items-center`}>
        <PlayIcon />
      </View>
    </View>
  );
};

export default VideoCard;
