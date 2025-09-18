import {container, TYPES} from '@app/common/inversify.config';
import SetCommentPlatformUseCase from '@app/features/inbox/domain/use_cases/SetCommentPlatformUseCase';
import {useMutation} from '@tanstack/react-query';
import {SetCommentsPlatformUseCaseParams} from '@app/features/inbox/domain/data_sources/inboxDataSource';
import useCommentsPlatform from '@app/features/inbox/presentation/hooks/useCommentsPlatform';
import useCommentsPlatformById from '@app/features/inbox/presentation/hooks/useCommentsPlatformById';

const setCommentPlatformUseCase = container.get<SetCommentPlatformUseCase>(
  TYPES.SetCommentPlatformUseCase,
);

export default function useSetCommentPlatform() {
  const {refetchComments} = useCommentsPlatform();
  const {refetch} = useCommentsPlatformById();

  const mutation = useMutation({
    mutationFn: async (values: SetCommentsPlatformUseCaseParams) =>
      setCommentPlatformUseCase.execute(values),
    onSuccess: () => {
      refetch();
      refetchComments();
    },
  });

  const setCommentPlatform = ({
    client_reply,
    platform_comment_id,
    selected_message,
    account_id,
  }: SetCommentsPlatformUseCaseParams) => {
    mutation.mutate({
      account_id,
      platform_comment_id,
      client_reply,
      selected_message,
    });
  };

  return {
    setCommentPlatform,
    ...mutation,
  };
}
