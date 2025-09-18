import {TouchableOpacity, View} from 'react-native';
import React from 'react';
import tw from 'styles';
import {Icon} from 'react-native-paper';
import OrbidiIsotype from '@app/common/components/OrbidiIsotype';

interface ProgressBarProps {
  progress: number;
  onGoBack: () => void;
}

const ProgressBar = ({progress, onGoBack}: ProgressBarProps) => {
  return (
    <View style={tw`flex-row rounded items-center justify-between mb-7`}>
      <TouchableOpacity
        style={[{transform: [{rotate: '180deg'}]}, tw`pl-3`]}
        onPress={onGoBack}>
        <Icon source="arrow-right" size={24} color="black" />
      </TouchableOpacity>
      <View
        style={tw`flex-1 h-2 bg-lightGrayBackground rounded-full overflow-hidden mx-4`}>
        <View
          style={[
            tw`h-full bg-primaryBase rounded-full`,
            {width: `${progress}%`},
          ]}
        />
      </View>

      <View style={tw`px-1.5`}>
        <OrbidiIsotype width={24} height={24} />
      </View>
    </View>
  );
};

export default ProgressBar;
