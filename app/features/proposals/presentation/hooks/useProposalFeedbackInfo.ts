import {TYPES, container} from '@app/common/inversify.config';
import GetProposalFeedbackInfoUseCase from '@app/features/proposals/domain/use_cases/getProposalFeedbackInfoUseCase';
import {keepPreviousData, useQuery} from '@tanstack/react-query';

const getProposalFeedbackInfoUseCase =
  container.get<GetProposalFeedbackInfoUseCase>(
    TYPES.GetProposalFeedbackInfoUseCase,
  );

type UseProposalFeedbackInfoArgs = {
  proposalId: string | undefined;
};

export default function useProposalFeedbackInfo({
  proposalId,
}: UseProposalFeedbackInfoArgs) {
  const query = useQuery({
    queryKey: ['proposals', proposalId, 'feedback'],
    queryFn: async () =>
      getProposalFeedbackInfoUseCase.execute({
        proposalId: proposalId as string,
      }),
    placeholderData: keepPreviousData,
    enabled: !!proposalId,
  });

  const feedbackInfo = query.data?.data;

  const limit = feedbackInfo?.feedback_limit ?? 0;
  const done = feedbackInfo?.feedback_done ?? 0;
  const hasAvailableFeedback = limit > done;
  const hasUsedFeedback = done > 0;

  return {hasAvailableFeedback, hasUsedFeedback, done, limit, ...query};
}
