import {TYPES, container} from '@app/common/inversify.config';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {CommentPlatformStatusType} from '@app/features/inbox/domain/entities/CommentPlatform';
import SetCommentPlatformStatusUseCase from '@app/features/inbox/domain/use_cases/setCommentPlatformStatusUseCase';
import useCommentsPlatform from '@app/features/inbox/presentation/hooks/useCommentsPlatform';
import {useMutation} from '@tanstack/react-query';
import {useInboxPlatformStore} from '@app/features/inbox/presentation/stores/InboxPlatformStore';
import useSummaryPlatform from '@app/features/inbox/presentation/hooks/useSummaryPlatform.ts';

const setCommentPlatformStatusUseCase =
  container.get<SetCommentPlatformStatusUseCase>(
    TYPES.SetCommentPlatformStatusUseCase,
  );

export default function useSendStatusComment() {
  const {currentCommentSelected} = useInboxPlatformStore();
  const {refetchComments} = useCommentsPlatform();
  const {refetch: refetchSummary} = useSummaryPlatform();
  const {selectedAccountUuid} = useAccountStore();

  const mutation = useMutation({
    mutationFn: async (values: {
      accountId: string;
      platform_comment_id: string;
      status: CommentPlatformStatusType;
      platform: string;
    }) => setCommentPlatformStatusUseCase.execute(values),
    onSuccess: () => {
      refetchComments();
      refetchSummary();
    },
  });

  const sendStatusComment = (status: CommentPlatformStatusType) => {
    mutation.mutate({
      accountId: selectedAccountUuid as string,
      platform_comment_id:
        currentCommentSelected?.platform_comment_id as string,
      status,
      platform: currentCommentSelected?.platform as string,
    });
  };

  return {
    sendStatusComment,
    ...mutation,
  };
}
