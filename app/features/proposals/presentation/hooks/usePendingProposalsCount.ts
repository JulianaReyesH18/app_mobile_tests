import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import {useEffect} from 'react';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import GetPendingProposalCountUseCase from '@app/features/proposals/domain/use_cases/getPendingProposalsCountUseCase';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {ProposalState} from '@app/features/proposals/domain/entities/Proposal';

const getPendingProposalsCountUseCase =
  container.get<GetPendingProposalCountUseCase>(
    TYPES.GetPendingProposalCountUseCase,
  );

export default function usePendingProposalsCount() {
  const {selectedAccountUuid} = useAccountStore();
  const {pendingProposalsCount, setPendingProposalsCount} = useProposalsStore();

  const {data, ...query} = useQuery({
    queryKey: getQueryKey({
      accountId: selectedAccountUuid,
    }),
    queryFn: () =>
      getPendingProposalsCountUseCase.execute({
        accountId: selectedAccountUuid as string,
      }),
    placeholderData: keepPreviousData,
    enabled: !!selectedAccountUuid,
  });

  useEffect(() => {
    setPendingProposalsCount(data?.data?.total_count ?? 0);
  }, [data]);

  return {pendingProposalsCount, ...query};
}

const getQueryKey = ({accountId}: {accountId: string | null}) => [
  'proposals',
  'count',
  ProposalState.TASK_PENDING_TO_APPLY_CHANGES,
  accountId,
];

usePendingProposalsCount.getQueryKey = getQueryKey;
