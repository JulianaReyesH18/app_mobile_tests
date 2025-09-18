import {keepPreviousData, useQuery} from '@tanstack/react-query';

import {QueryConstants} from '@app/common/constants/queryContants';
import {TYPES, container} from '@app/common/inversify.config';
import GetCompetitorsUseCase from '../../domain/use_cases/getCompetitorsUseCase';

type UseCompetitorsArgs = {
  universalId: string | null;
};

const getCompetitorsUseCase = container.get<GetCompetitorsUseCase>(
  TYPES.GetCompetitorsUseCase,
);

const useCompetitors = ({universalId}: UseCompetitorsArgs) => {
  async function getCompetitors() {
    if (!universalId) {
      return null;
    }

    const competitorsResponse = getCompetitorsUseCase.execute({
      universalId,
    });
    const {data} = await competitorsResponse;

    return data;
  }

  const query = useQuery({
    queryKey: getQueryKey({universalId}),
    queryFn: () => getCompetitors(),
    placeholderData: keepPreviousData,
    enabled: !!universalId,
    throwOnError: true,
  });

  const hasCompetitors = Boolean(
    query?.data &&
      query?.data?.some(competitor => competitor.universalId !== universalId),
  );

  return {
    query,
    hasCompetitors,
  };
};

const getQueryKey = ({
  universalId,
}: {
  universalId: string | null | undefined;
}) => [QueryConstants.competitorList, universalId];

useCompetitors.getQueryKey = getQueryKey;

export default useCompetitors;
