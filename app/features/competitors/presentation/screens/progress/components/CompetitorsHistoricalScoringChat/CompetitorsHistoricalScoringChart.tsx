import OrbidiText from '@app/common/components/OrbidiText';
import {widthWithPadding} from '@app/common/constants/deviceConstants';
import CustomDataPoint from '@app/features/competitors/presentation/screens/progress/components/CompetitorsHistoricalScoringChat/CustomDataPoint';
import CustomLabel from '@app/features/competitors/presentation/screens/progress/components/CompetitorsHistoricalScoringChat/CustomLabel';
import {
  DataEntry,
  DataItem,
  DataType,
} from '@app/features/competitors/presentation/screens/progress/components/CompetitorsHistoricalScoringChat/types';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {FlatList, View} from 'react-native';
import {LineChart, LineChartPropsType} from 'react-native-gifted-charts';
import tw from 'styles';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import useHistoricalScoring from '@app/features/competitors/presentation/hooks/useHistoricalScoring';
import {getWeekLabel} from '@app/features/competitors/presentation/screens/progress/components/CompetitorsHistoricalScoringChat/helpers';

interface ChartProps {
  dataEntries: DataEntry[];
  chartOptions: LineChartPropsType;
  nextUpdateIn: string;
  dataType: DataType;
}

const CompetitorsHistoricalScoringChart: React.FC<ChartProps> = ({
  dataEntries,
  chartOptions,
  nextUpdateIn,
  dataType,
}) => {
  const [focusedXIndex, setFocusedXIndex] = React.useState<number>();

  const {t} = useTranslation();

  const {selectedAccount} = useSelectedAccount();

  const {query} = useHistoricalScoring({
    universalId: selectedAccount?.universalId ?? null,
    metric: 'scoring',
  });

  const customerBusinessName = query?.data?.data?.name;

  const enhancedDataEntries = dataEntries.map(entry => ({
    ...entry,
    data: entry.data.map((point, pointIndex) => ({
      ...point,
      customDataPoint: () => (
        <CustomDataPoint
          data={entry}
          isFirst={point.isFirst}
          isLast={point.isLast}
        />
      ),
      focusedCustomDataPoint: () => (
        <CustomDataPoint
          data={entry}
          isFirst={point.isFirst}
          isLast={point.isLast}
          isFocused
        />
      ),
      dataPointLabelComponent: () => {
        if (customerBusinessName !== entry.name) {
          return null;
        }

        const getCompetitorsPoints = () => {
          const points: DataItem[] = [];
          dataEntries.forEach(entry => {
            const currentPoint = entry.data[pointIndex];
            points.push(currentPoint);
          });

          return points;
        };

        const points = getCompetitorsPoints();
        const sortedPoints = points.sort((a, b) => b.value - a.value);
        return (
          <View style={tw`flex gap-1`}>
            {sortedPoints.map((point, index) => (
              <CustomLabel
                key={index}
                currentValue={point.currentValue}
                previousVal={point.previousValue}
                color={point.color}
                isFirst={point.isFirst}
                isLast={point.isLast}
                sufix={point.sufix}
                canShowPlusSign={dataType === 'evolution' && !point.isFirst}
              />
            ))}
          </View>
        );
      },
    })),
  }));

  // Update chart data assignments
  const chartData = enhancedDataEntries[0]?.data || [];
  const chartData2 = enhancedDataEntries[1]?.data || [];
  const chartData3 = enhancedDataEntries[2]?.data || [];
  // Update chart options to include the enhanced data
  const updatedChartOptions: LineChartPropsType = {
    ...chartOptions,
    data: chartData,
    data2: chartData2,
    data3: chartData3,
    rulesType: 'solid',
    rulesColor: tw.color('background'),
    showStripOnFocus: true,
    showTextOnFocus: true,
    focusEnabled: true,
    endSpacing: 0,
    adjustToWidth: true,
    parentWidth: widthWithPadding - 58,
    curved: true,
    curvature: 0.05,
    xAxisThickness: 1,
    xAxisLabelsVerticalShift: 10,
    xAxisLabelTextStyle: tw`text-xs text-textSoft font-geistSemiBold`,
    xAxisColor: tw.color('strokeDisabled'),
    yAxisTextStyle: tw`text-xs text-textSoft font-geistSemiBold`,
    yAxisThickness: 0,
    stripStrokeDashArray: [3, 3],
    stripHeight: 300,
    focusedDataPointIndex: focusedXIndex,
    getPointerProps: ({pointerIndex}: {pointerIndex: number}) => {
      if (pointerIndex !== undefined) {
        setFocusedXIndex(pointerIndex);
      }
    },
    onFocus: (_items: DataItem, index: number) => {
      setFocusedXIndex(index);
    },
    unFocusOnPressOut: false,
    pointerConfig: {
      persistPointer: true,
      showPointerStrip: false,
      pointerComponent: () => null,
    },
  };

  const weekLabel =
    chartOptions.xAxisLabelTexts && focusedXIndex !== undefined
      ? getWeekLabel(chartOptions.xAxisLabelTexts, focusedXIndex)
      : '';

  return (
    <View
      style={tw`bg-white justify-between rounded-xl border border-tagNeutralBorder p-4 h-80 shadow shadow-bgInteractive`}>
      <View style={tw`flex-row items-center justify-between mb-2`}>
        <OrbidiText
          text={weekLabel}
          style={tw`text-xs text-textSub font-geistSemiBold`}
        />
        <OrbidiText
          text={t('competitors.updateIn', {time: nextUpdateIn})}
          style={tw`text-xs text-textSoft`}
        />
      </View>
      <LineChart {...updatedChartOptions} />
      <View style={tw`flex-col items-center`}>
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={dataEntries}
          keyExtractor={item => item.name}
          horizontal
          contentContainerStyle={tw`flex-row items-center gap-4 justify-center mt-2`}
          renderItem={({item}) => (
            <View style={tw`flex-row items-center gap-1`}>
              <View
                style={[tw`w-2 h-2 rounded-0.5`, {backgroundColor: item.color}]}
              />
              <OrbidiText
                text={item.name}
                style={tw`text-xs text-textSub font-geistSemiBold`}
              />
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default CompetitorsHistoricalScoringChart;
