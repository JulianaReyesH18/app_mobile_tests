import {View} from 'react-native';
import React from 'react';
import {LineChart} from 'react-native-gifted-charts';
import tw from 'styles';

type Point = {
  value: number;
};

type DataStructure = {
  points: Point[];
};

const data: DataStructure = {
  points: [{value: 0}, {value: 80}, {value: 47}, {value: 75}],
};

const lastValue = data.points[data.points.length - 1]?.value;
const secondLastValue = data.points[data.points.length - 2]?.value;

const twColor = lastValue > secondLastValue ? 'stateSuccess' : 'stateError';
const hexColor = lastValue > secondLastValue ? '#38C793' : '#DF1C41';

const ScoreGraph = () => {
  const lineData = data.points.map((point, index) => {
    const isFirst = index === 0;
    const isLast = index === data.points.length - 1;

    return {
      onPress: () => {
        console.log('point pressed');
      },
      id: index,
      value: point.value,
      color: twColor,
      isFirst: isFirst,
      isLast: isLast,
      customDataPoint: () => (
        <CustomDataPoint color={hexColor} isFirst={isFirst} isLast={isLast} />
      ),
    };
  });

  return (
    <LineChart
      initialSpacing={10}
      noOfVerticalLines={10}
      verticalLinesSpacing={20}
      height={35}
      yAxisOffset={0}
      adjustToWidth
      width={45}
      yAxisThickness={0}
      xAxisThickness={0}
      hideYAxisText
      hideRules
      rulesType="solid"
      disableScroll
      data={lineData}
      color1={hexColor}
      maxValue={100}
      endSpacing={0}
      curved
      curvature={0.1}
      showStripOnFocus
    />
  );
};

const CustomDataPoint = ({
  color,
  isFirst,
  isLast,
}: {
  color: string;
  isFirst: boolean;
  isLast: boolean;
}) => {
  const position = isFirst ? 'first' : isLast ? 'last' : 'middle';

  if (position === 'middle') {
    return <></>;
  }

  return (
    <View
      style={[
        tw`w-3 h-3 rounded-full mb-1 mr-0.5`,
        {
          backgroundColor: color,
        },
      ]}
    />
  );
};

export default ScoreGraph;
