import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {BriefProgressResponse} from '@app/features/brief/data/models/apiBrief';
import GetBriefProgressUseCase from '@app/features/brief/use_cases/getBriefProgress';

const getBriefProgressUseCase = container.get<GetBriefProgressUseCase>(
  TYPES.GetBriefProgressUseCase,
);

interface UseBriefProgressProps {
  type: 'unit' | 'section';
}

export default function useBriefProgress({type}: UseBriefProgressProps) {
  const {selectedAccountUuid: accountUuid} = useAccountStore();

  async function getBriefProgress(): Promise<BriefProgressResponse | null> {
    if (accountUuid === null) {
      return null;
    }

    const response = await getBriefProgressUseCase.execute({
      accountUuid,
      type,
    });

    return response.data ?? null;
  }

  const {data, ...query} = useQuery<BriefProgressResponse | null>({
    queryKey: getQueryKey(type, accountUuid),
    queryFn: getBriefProgress,
    placeholderData: keepPreviousData,
  });

  const briefProgress = data?.progress ?? 0;

  return {
    briefProgress,
    ...query,
  };
}

const getQueryKey = (type: 'unit' | 'section', accountUuid: string | null) => [
  'briefProgress',
  accountUuid,
  type,
];

useBriefProgress.getQueryKey = getQueryKey;
