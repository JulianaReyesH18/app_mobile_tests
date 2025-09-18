import {useEffect} from 'react';
import {
  keepPreviousData,
  useQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';

import GetProposalConversationUseCase from '../../domain/use_cases/getProposalConversationUseCase';
import ToggleProposalConversationUseCase from '../../domain/use_cases/toggleProposalConversationUseCase';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';

const getProposalConversationUseCase =
  container.get<GetProposalConversationUseCase>(
    TYPES.GetProposalConversationUseCase,
  );

const toggleProposalConversationUseCase =
  container.get<ToggleProposalConversationUseCase>(
    TYPES.ToggleProposalConversationUseCase,
  );

type useProposalConversationArgs = {
  proposalId: string | undefined;
};

export default function useProposalConversation({
  proposalId,
}: useProposalConversationArgs) {
  const {feedbackConversation, setFeebackConversation} = useProposalsStore();
  const queryClient = useQueryClient();

  const {data, ...query} = useQuery({
    queryKey: ['proposal', proposalId, 'conversation'],
    queryFn: async () =>
      getProposalConversationUseCase.execute({
        proposalId: proposalId as string,
      }),
    placeholderData: keepPreviousData,
    enabled: !!proposalId,
  });

  const toggleConversationMutation = useMutation({
    mutationFn: async ({
      isBidirectional,
      addCloseMessage,
    }: {
      isBidirectional: boolean;
      addCloseMessage: boolean;
    }) => {
      if (!proposalId) {
        throw new Error('Proposal ID is required');
      }
      return toggleProposalConversationUseCase.execute({
        proposalId,
        isBidirectional,
        addCloseMessage,
      });
    },
    onSuccess: () => {
      // Invalidate and refetch conversation data
      queryClient.invalidateQueries({
        queryKey: ['proposal', proposalId, 'conversation'],
      });
    },
  });

  useEffect(() => {
    setFeebackConversation(data?.data ?? null);
  }, [data]);

  return {
    feedbackConversation,
    setFeebackConversation,
    toggleConversationMutation,
    ...query,
  };
}
