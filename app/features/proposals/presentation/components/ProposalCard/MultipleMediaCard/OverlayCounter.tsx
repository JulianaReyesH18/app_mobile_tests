import React from 'react';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import {View} from 'react-native';

interface OverlayCounterProps {
  count: number;
  compact?: boolean;
  xCarouselCount: number;
  yCarouselCount: number;
}

const OverlayCounter: React.FC<OverlayCounterProps> = ({
  count,
  compact = false,
}) => {
  const COMPACT_TEXT_SIZE = '2xl';
  const REGULAR_TEXT_SIZE = '5xl';

  const textSize = compact ? COMPACT_TEXT_SIZE : REGULAR_TEXT_SIZE;

  return (
    <View style={tw`absolute z-50 h-1/2 w-full h-full`}>
      <OrbidiText
        text={`+${count}`}
        style={tw`text-${textSize} text-white absolute bottom-1/5 right-1/5`}
      />
    </View>
  );
};

export default OverlayCounter;
