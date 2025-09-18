import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import useHistoricalScoring from '@app/features/competitors/presentation/hooks/useHistoricalScoring';
import {
  processDataEntries,
  processDataPoints,
  DATA_TYPE_MAP,
  calculateMaxValue,
  getChartOptions,
} from '@app/features/competitors/presentation/screens/progress/components/CompetitorsHistoricalScoringChat/helpers';
import {DataType} from '@app/features/competitors/presentation/screens/progress/components/CompetitorsHistoricalScoringChat/types';
import {useHistoricalScoringStore} from '@app/features/competitors/presentation/stores/useHistoricalScoringStore';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';

export function useCompetitorsHistoricalScoring() {
  const {selectedAccount} = useSelectedAccount();
  const {metric} = useHistoricalScoringStore();

  const {
    query: {isLoading, data},
  } = useHistoricalScoring({
    metric,
    universalId: selectedAccount?.universalId ?? null,
  });
  const historicalScoringData = data?.data;

  if (isLoading || !historicalScoringData) {
    return {};
  }

  const dataType = historicalScoringData.type as DataType;

  const entries = processDataEntries(historicalScoringData);
  const dataEntries = processDataPoints(entries, dataType);

  const predefinedMaxValue = DATA_TYPE_MAP[dataType].maxValue;
  const maxValue =
    predefinedMaxValue !== undefined
      ? predefinedMaxValue
      : calculateMaxValue(dataEntries);

  const chartOptions = getChartOptions(
    dataEntries,
    dataType,
    maxValue,
    historicalScoringData.history,
  );

  const dateUntilUpdate = new Date(
    Number(historicalScoringData.dateUntilUpdate),
  );

  const nextUpdateIn = DateTimeUtils.formatDistanceStrict({
    startDate: new Date(),
    endDate: dateUntilUpdate,
  });

  return {
    dataEntries,
    chartOptions,
    nextUpdateIn,
    dataType,
    isLoading,
  };
}
