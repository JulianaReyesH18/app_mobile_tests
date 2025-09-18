import {useEffect} from 'react';
import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import GetBriefUseCase from '@app/features/brief/use_cases/getBriefUseCase';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {useBriefStore} from '@app/features/brief/presentation/stores/briefStore';
import {ApiBriefResponse} from '@app/features/brief/data/models/apiBrief';

const getBriefUseCase = container.get<GetBriefUseCase>(TYPES.GetBriefUseCase);

export default function useBrief() {
  const {selectedAccountUuid: accountUuid} = useAccountStore();
  const {briefSections, setBriefSections} = useBriefStore();

  async function getBriefSections(): Promise<ApiBriefResponse | null> {
    if (accountUuid === null) {
      return null;
    }

    const response = await getBriefUseCase.execute({
      accountUuid,
    });

    return response.data ?? null;
  }

  const {data, ...query} = useQuery<ApiBriefResponse | null>({
    queryKey: getQueryKey(accountUuid),
    queryFn: getBriefSections,
    placeholderData: keepPreviousData,
  });

  const dataBrief = data?.sections;

  useEffect(() => {
    setBriefSections(dataBrief ?? []);
  }, [dataBrief]);

  return {
    briefSections,
    isFirstTime: data?.is_first_time ?? false,
    ...query,
  };
}

const getQueryKey = (accountUuid: string | null) => [
  'briefSections',
  accountUuid,
];

useBrief.getQueryKey = getQueryKey;
