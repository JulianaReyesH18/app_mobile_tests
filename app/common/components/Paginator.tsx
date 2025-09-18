import React from 'react';
import {View} from 'react-native';
import tw from 'styles';
import {Style} from 'twrnc';

type PaginatorProps = {
  data: unknown[];
  currentIndex: number;
  indicatorStyle?: Style;
  indicatorColor?: (isActive: boolean) => string;
};

const Paginator = ({
  data,
  currentIndex,
  indicatorStyle,
  indicatorColor,
}: PaginatorProps) => {
  return (
    <View style={tw`flex-row mx-auto`}>
      {data.map((_: any, i: number) => {
        const isActive = i === currentIndex;

        const isActiveInternalColor = isActive
          ? 'bg-textPrimary'
          : 'bg-unselectedDot';

        const color = indicatorColor
          ? indicatorColor(isActive)
          : isActiveInternalColor;

        return (
          <View
            key={`paginator-dot-${i.toString()}`}
            style={{
              ...tw`w-1.5 h-1.5 rounded-full mx-2`,
              ...indicatorStyle,
              ...tw`${color}`,
            }}
          />
        );
      })}
    </View>
  );
};

export default Paginator;
