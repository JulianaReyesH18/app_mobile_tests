import useProposalMutations from './useProposalMutations';
import {useProposalsStore} from '../stores/proposalStore';
import {DataSuccess} from '@app/common/resources/DataState';
import {useQueryClient} from '@tanstack/react-query';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';

const useBulkApproveProposals = () => {
  const {approveProposalWithoutCallback} = useProposalMutations();
  const {selectedAccountUuid: accountId} = useAccountStore();
  const {
    proposalsToApprove,

    clearProposalsToApprove,
    approveProposal,
    removePendingToApproveProposal,
    clearLastApprovedProposal,
  } = useProposalsStore();
  const queryClient = useQueryClient();

  const bulkApproveProposals = async () => {
    if (!proposalsToApprove || proposalsToApprove.length === 0) {
      return;
    }

    try {
      const bulkApproveReponse = await Promise.all(
        proposalsToApprove?.map(proposalUuid =>
          approveProposalWithoutCallback.mutateAsync({
            proposalId: proposalUuid,
          }),
        ),
      );
      bulkApproveReponse.forEach(response => {
        if (response instanceof DataSuccess) {
          const proposalId = response.data?.id;
          approveProposal(proposalId);
          removePendingToApproveProposal(proposalId);
        }
      });
      clearProposalsToApprove();
      clearLastApprovedProposal();
      queryClient.invalidateQueries({
        queryKey: ['lastActions', 'all', accountId],
      });
    } catch (e) {
      console.error('Error approving proposals in bulk', e);
    }
  };

  return {bulkApproveProposals};
};

export default useBulkApproveProposals;
