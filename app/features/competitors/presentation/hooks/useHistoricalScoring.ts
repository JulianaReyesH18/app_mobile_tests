import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import GetHistoricalScoringUseCase from '../../domain/use_cases/getHistoricalScoringUseCase';
import {ScoringMetricType} from '@app/features/competitors/domain/entities/historicalScoringRequestParams';
import {ScoreHistory} from '@app/features/competitors/presentation/screens/map/CompetitorsMap';

type UseHistorialScoringArgs = {
  universalId: string | null;
  metric: ScoringMetricType;
};

const getHistoricalScoringUseCase = container.get<GetHistoricalScoringUseCase>(
  TYPES.GetHistoricalScoringUseCase,
);

export default function useHistoricalScoring({
  universalId,
  metric,
}: UseHistorialScoringArgs) {
  const query = useQuery({
    queryKey: ['historicalScoring', universalId, metric],
    queryFn: () =>
      getHistoricalScoringUseCase.execute({
        universalId: universalId!,
        metric,
      }),
    placeholderData: keepPreviousData,
    enabled: !!universalId,
    throwOnError: true,
  });

  const historicalScoringValuesByCompetitor =
    query.data?.data?.history.reduce((acc, historyItem) => {
      historyItem.competitors.forEach(competitor => {
        if (!acc[competitor.universalId]) {
          acc[competitor.universalId] = [];
        }

        acc[competitor.universalId].push({value: Number(competitor.value)});
      });

      return acc;
    }, {} as Record<string, ScoreHistory[]>) ?? {};

  const customerHistoricalScoringValues =
    query.data?.data?.history.map(historyItem => ({
      value: Number(historyItem.value),
    })) ?? [];

  return {
    query,
    historicalScoringValuesByCompetitor,
    customerHistoricalScoringValues,
  };
}
