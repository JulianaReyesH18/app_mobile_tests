import {View} from 'react-native';
import React from 'react';
import {LineChart, LineChartPropsType} from 'react-native-gifted-charts';
import tw from 'styles';
import {ScoreHistory} from '@app/features/competitors/presentation/screens/map/CompetitorsMap';
import {DataType} from '@app/features/competitors/presentation/screens/progress/components/CompetitorsHistoricalScoringChat/types';

interface ScoreGraphProps {
  data: ScoreHistory[];
  lineChartProps?: LineChartPropsType;
  isPositiveTrend?: boolean;
  metric?: DataType;
}

const ScoreGraph = ({
  data,
  lineChartProps,
  isPositiveTrend,
  metric,
}: ScoreGraphProps) => {
  const sucessColorTw = tw.color('stateSuccess');
  const errorColorTw = tw.color('stateError');

  const twColor = isPositiveTrend ? 'stateSuccess' : 'stateError';
  const hexColor = isPositiveTrend ? sucessColorTw : errorColorTw;

  const lineData = data.map((point, index) => {
    const isFirst = index === 0;
    const isLast = index === data.length - 1;
    const valueWithOffset =
      metric === 'evolution' ? point.value + 1 : point.value;

    return {
      onPress: () => {
        console.log('point pressed');
      },
      id: index,
      value: valueWithOffset,
      color: twColor,
      isFirst: isFirst,
      isLast: isLast,
      customDataPoint: () => (
        <CustomDataPoint color={twColor} isFirst={isFirst} isLast={isLast} />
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
      {...lineChartProps}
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
  if (!isFirst && !isLast) {
    return <></>;
  }

  return (
    <View style={[tw`w-2.5 h-2.5 rounded-full mb-1 mr-0.5 bg-${color}`]} />
  );
};

export default ScoreGraph;
