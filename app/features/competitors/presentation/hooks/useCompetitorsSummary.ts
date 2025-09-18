import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';

import {QueryConstants} from '@app/common/constants/queryContants';

import GetCompetitorSummaryUseCase from '@app/features/competitors/domain/use_cases/getCompetitorSummaryUseCase';

const getCompetitorSummaryUseCase = container.get<GetCompetitorSummaryUseCase>(
  TYPES.GetCompetitorSummaryUseCase,
);

const useCompetitorsSummary = ({universalId}: {universalId: string | null}) => {
  const query = useQuery({
    queryKey: getQueryKey({universalId}),
    queryFn: () =>
      getCompetitorSummaryUseCase.execute({universalId: universalId!}),
    enabled: !!universalId,
    placeholderData: keepPreviousData,
  });

  const myBusinessData = query?.data?.data;

  return {
    query,
    myBusinessData,
  };
};

const getQueryKey = ({
  universalId,
}: {
  universalId: string | null | undefined;
}) => [QueryConstants.competitorSummary, universalId];

useCompetitorsSummary.getQueryKey = getQueryKey;

export default useCompetitorsSummary;
