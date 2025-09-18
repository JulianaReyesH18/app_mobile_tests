import {DataEntry} from '@app/features/competitors/presentation/screens/progress/components/CompetitorsHistoricalScoringChat/types';
import React from 'react';
import {View} from 'react-native';
import tw from 'styles';

interface CustomDataPointProps {
  data: DataEntry;
  isFirst?: boolean;
  isLast?: boolean;
  isFocused?: boolean;
}

const CustomDataPoint = ({
  data,
  isFirst,
  isLast,
  isFocused,
}: CustomDataPointProps) => {
  const shouldShow = isFirst || isLast || isFocused;

  if (!shouldShow) return null;

  const isBetweenExtremes = !isFirst && !isLast;

  return (
    <View
      style={[
        tw`${
          isFocused && isBetweenExtremes ? 'w-2 h-2 mx-auto' : 'w-3 h-3'
        } rounded-full mb-1`,

        {backgroundColor: data.color},
      ]}
    />
  );
};

export default CustomDataPoint;
