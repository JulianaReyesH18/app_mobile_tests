import {View} from 'react-native';
import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import tw from 'styles';
import ScoreGraph from './ScoreGraph';
import {Icon} from 'react-native-paper';
import {ScoreHistory} from '@app/features/competitors/presentation/screens/map/CompetitorsMap';
import {WeekDiffType} from '@app/features/competitors/domain/entities/competitors';
import {DATA_TYPE_MAP} from '@app/features/competitors/presentation/screens/progress/components/CompetitorsHistoricalScoringChat/helpers';
import {DataType} from '@app/features/competitors/presentation/screens/progress/components/CompetitorsHistoricalScoringChat/types';

interface CompetitorInfoCardScoreProps {
  scoreHistory: ScoreHistory[];
  percentageChange: string;
  weekDiffType: WeekDiffType;
  scoring: string;
  metric?: DataType;
}

const CompetitorInfoCardScore = ({
  scoreHistory,
  percentageChange,
  weekDiffType,
  scoring,
  metric,
}: CompetitorInfoCardScoreProps) => {
  const isPositiveTrend = weekDiffType === 'increase';
  const trendColor = isPositiveTrend ? 'stateSuccess' : 'stateError';

  const trendIconRotation = isPositiveTrend ? '0deg' : '180deg';

  const maxValue = metric ? DATA_TYPE_MAP[metric].maxValue : 100;

  return (
    <>
      <View style={tw`w-20`}>
        <ScoreGraph
          data={scoreHistory}
          lineChartProps={{
            thickness: 1,
            xAxisLabelsHeight: 0,
            yAxisLabelWidth: 0,
            endSpacing: 4,
            width: 70,
            height: 45,
            maxValue: maxValue * 1.2,
          }}
          isPositiveTrend={isPositiveTrend}
          metric={metric}
        />
      </View>
      <View style={tw`ml-1 items-end justify-center`}>
        <View style={tw`bg-${trendColor} items-center rounded w-10`}>
          <OrbidiText
            text={scoring}
            style={tw`text-white text-4.5 font-geistBold h-6`}
          />
        </View>
        <View style={tw`flex-row items-center`}>
          <View style={[{transform: [{rotate: trendIconRotation}]}]}>
            <Icon source="triangle" size={9} color={tw.color(trendColor)} />
          </View>
          <OrbidiText
            text={` ${isPositiveTrend ? '+' : ''}${percentageChange}%`}
            style={tw`text-2.75 font-geistSemiBold`}
          />
        </View>
      </View>
    </>
  );
};

export default CompetitorInfoCardScore;
