import {container, TYPES} from '@app/common/inversify.config';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import GetSummaryPlatformUseCase from '@app/features/inbox/domain/use_cases/getSummaryPlatformUseCase';
import {
  defaultSummaryPlatform,
  useInboxPlatformStore,
} from '@app/features/inbox/presentation/stores/InboxPlatformStore';
import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {useEffect} from 'react';

const getSummaryPlatformUseCase = container.get<GetSummaryPlatformUseCase>(
  TYPES.GetSummaryPlatformUseCase,
);

export default function useSummaryPlatform() {
  const {selectedAccountUuid} = useAccountStore();
  const {setSummaryPlatform} = useInboxPlatformStore();

  async function getSummaryPlatform() {
    if (!selectedAccountUuid) return defaultSummaryPlatform;

    const summaryPlatformResponse = await getSummaryPlatformUseCase.execute({
      accountId: selectedAccountUuid,
    });

    return summaryPlatformResponse.data?.data ?? defaultSummaryPlatform;
  }

  const {data, ...query} = useQuery({
    queryKey: getQueryKey({accountId: selectedAccountUuid}),
    queryFn: getSummaryPlatform,
    placeholderData: keepPreviousData,
    enabled: !!selectedAccountUuid,
    throwOnError: true,
  });

  useEffect(() => {
    if (data) {
      setSummaryPlatform(data);
    }
  }, [data]);

  return {
    ...query,
  };
}

const getQueryKey = ({accountId}: {accountId: string | null}) => [
  'summary',
  accountId,
];

useSummaryPlatform.getQueryKey = getQueryKey;
