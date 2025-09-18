import HistoricalScoringEntity, {
  History,
} from '@app/features/competitors/domain/entities/historicalScoring';
import {t} from 'i18next';

import {
  MAX_ORBIDI_SCORE,
  MAX_RATING_STARS,
} from '@app/common/constants/appConstants';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import {
  RawDataEntry,
  DataEntry,
  DataItem,
  RawDataItem,
  DataType,
} from '@app/features/competitors/presentation/screens/progress/components/CompetitorsHistoricalScoringChat/types';
import {startOfWeek, getWeek, subDays} from 'date-fns';

export function processDataEntries(
  historicalScoring: HistoricalScoringEntity,
): RawDataEntry[] {
  const entriesMap = new Map<string, RawDataEntry>();
  const history = historicalScoring.history;

  history.forEach(historyItem => {
    historyItem.competitors.forEach(({name, hexColor, value}) => {
      let entry = entriesMap.get(name);

      if (!entry) {
        entry = {name, color: hexColor, data: []};
        entriesMap.set(name, entry!);
      }

      entry.data.push({value: parseFloat(value)}); // This is acceptable now
    });
  });

  const customerBusinessName = historicalScoring.name;
  const customerBusinessColor = historicalScoring.hexColor;

  entriesMap.set(customerBusinessName, {
    color: customerBusinessColor,
    name: customerBusinessName,
    data: history.map(({value}) => ({value: parseFloat(value)})),
  });

  return Array.from(entriesMap.values());
}

export function processDataPoints(
  entries: RawDataEntry[],
  dataType: DataType,
): DataEntry[] {
  return entries.map(item => {
    const processedData: DataItem[] = item.data.map((point, index) =>
      createDataPoint(item, point, index, dataType),
    );

    return {
      name: item.name,
      color: item.color,
      data: processedData,
    };
  });
}

export function createDataPoint(
  item: RawDataEntry,
  point: RawDataItem,
  index: number,
  dataType: DataType,
): DataItem {
  const isFirst = index === 0;
  const isLast = index === item.data.length - 1;
  const currentValue = point.value.toFixed(1);
  const previousValue = isFirst
    ? currentValue
    : item.data[index - 1].value.toFixed(1);

  const sufix = DATA_TYPE_MAP[dataType].sufix;

  const valueWithOffset =
    dataType === 'evolution' ? point.value + 1 : point.value;

  return {
    ...point,
    value: valueWithOffset,
    id: index,
    isFirst,
    isLast,
    currentValue,
    previousValue,
    sufix,
    color: item.color,
    name: item.name,
  };
}

export function calculateMaxValue(entries: DataEntry[]): number {
  return Math.ceil(
    Math.max(...entries.flatMap(line => line.data.map(p => p.value)), 0),
  );
}

export function generateYAxisLabels(
  maxValue: number,
  dataType: DataType,
): string[] {
  const stepValue = DATA_TYPE_MAP[dataType].stepValue;
  const mostNegativeValue = DATA_TYPE_MAP[dataType].mostNegativeValue;

  if (dataType === 'evolution') {
    const totalSpan = Math.abs(mostNegativeValue) + Math.abs(maxValue);
    const numSteps = Math.ceil(totalSpan / stepValue) + 1;

    const labels = Array.from({length: numSteps}, (_, i) => {
      const value = mostNegativeValue + i * stepValue;
      return `${value}`;
    });

    return labels;
  }

  const numSteps = Math.ceil(maxValue / stepValue) + 1;

  return Array.from({length: numSteps}, (_, i) => (i * stepValue).toString());
}

export function generateXAxisLabels(history: History[]): string[] {
  return history.map(item => `S${item.week.split('-')[1]}`);
}

export function getChartOptions(
  dataEntries: DataEntry[],
  dataType: DataType,
  maxValue: number,
  history: History[],
) {
  return {
    height: 180,
    color1: dataEntries[0]?.color,
    color2: dataEntries[1]?.color,
    color3: dataEntries[2]?.color,
    data: dataEntries[0]?.data,
    data2: dataEntries[1]?.data,
    data3: dataEntries[2]?.data,
    stepValue: DATA_TYPE_MAP[dataType].stepValue,
    maxValue,
    yAxisLabelTexts: generateYAxisLabels(maxValue, dataType),
    xAxisLabelTexts: generateXAxisLabels(history),
    // Exclude properties that include React components
  };
}

export function getWeekLabel(xLabels: string[], focusedXIndex: number): string {
  const firstDayOfWeekDate = startOfWeek(new Date(), {
    weekStartsOn: 1,
  });
  const currentWeek = getWeek(new Date(), {
    weekStartsOn: 1,
  });

  const focusedLabel = xLabels?.[focusedXIndex];
  const weekNumber = focusedLabel ? Number(focusedLabel?.split('S')[1]) : null;

  const getMondayDate = () => {
    if (!weekNumber) return null;
    const weekDiff = currentWeek - weekNumber;
    const daysOffset = weekDiff * 7;

    const mondayDate = subDays(firstDayOfWeekDate, daysOffset);
    return DateTimeUtils.formatDateTime(mondayDate, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const monday = getMondayDate();

  return monday && weekNumber
    ? t('competitors.weekLabel', {week: weekNumber, date: monday})
    : '';
}

export const DATA_TYPE_MAP: Record<
  DataType,
  {
    chartType: string;
    stepValue: number;
    maxValue: number;
    sufix: string;
    mostNegativeValue: number;
  }
> = {
  scoring: {
    chartType: t('competitors.scoringType.scoring'),
    stepValue: 25,
    maxValue: MAX_ORBIDI_SCORE,
    mostNegativeValue: 0,
    sufix: '',
  },
  evolution: {
    chartType: t('competitors.scoringType.evolution'),
    stepValue: 0.5,
    maxValue: 2,
    sufix: '%',
    mostNegativeValue: -1,
  },
  ratings: {
    chartType: t('competitors.scoringType.ratings'),
    stepValue: 1,
    maxValue: MAX_RATING_STARS,
    sufix: '⭐',
    mostNegativeValue: 0,
  },
};
