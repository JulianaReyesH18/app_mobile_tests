import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import {useEffect} from 'react';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import GetPendingFeedbackProposalCountUseCase from '@app/features/proposals/domain/use_cases/getPendingFeedbackCount';

const getPendingProposalsFeedbackCountUseCase =
  container.get<GetPendingFeedbackProposalCountUseCase>(
    TYPES.GetPendingFeedbackProposalCountUseCase,
  );

export default function usePendingFeedbackCount() {
  const {selectedAccountUuid} = useAccountStore();
  const {pendingFeedbackCount, setPendingFeedbackCount} = useProposalsStore();

  const {data, ...query} = useQuery({
    queryKey: getQueryKey({
      accountId: selectedAccountUuid,
    }),
    queryFn: () =>
      getPendingProposalsFeedbackCountUseCase.execute({
        accountId: selectedAccountUuid as string,
      }),
    placeholderData: keepPreviousData,
    enabled: !!selectedAccountUuid,
  });

  useEffect(() => {
    setPendingFeedbackCount(data?.data?.total_count ?? 0);
  }, [data]);

  return {pendingFeedbackCount, ...query};
}

const getQueryKey = ({accountId}: {accountId: string | null}) => [
  'proposals',
  'feedback',
  'count',
  accountId,
];

usePendingFeedbackCount.getQueryKey = getQueryKey;
