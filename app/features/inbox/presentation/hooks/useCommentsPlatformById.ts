import {TYPES, container} from '@app/common/inversify.config';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {CommentEntity} from '@app/features/inbox/domain/entities/CommentPlatform';
import GetCommentPlatformByIdUseCase from '@app/features/inbox/domain/use_cases/getCommentsPlatformByIdUseCase';
import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {useEffect, useState} from 'react';
import {useInboxPlatformStore} from '@app/features/inbox/presentation/stores/InboxPlatformStore';

const getCommentPlatformByIdUseCase =
  container.get<GetCommentPlatformByIdUseCase>(
    TYPES.GetCommentsPlatformByIdUseCase,
  );

export default function useCommentsPlatformById() {
  const {currentCommentSelected} = useInboxPlatformStore();
  const {selectedAccountUuid} = useAccountStore();

  const [commentData, setCommentData] = useState<CommentEntity | null>(null);
  const {data, isLoading, ...query} = useQuery({
    queryKey: [
      'commentsById',
      selectedAccountUuid,
      currentCommentSelected,
      currentCommentSelected?.platform_comment_id,
    ],
    queryFn: async () => {
      if (!currentCommentSelected?.platform_comment_id) {
        return null;
      }

      return getCommentPlatformByIdUseCase.execute({
        accountId: selectedAccountUuid as string,
        platform_comment_id: currentCommentSelected.platform_comment_id,
      });
    },
    placeholderData: keepPreviousData,
    enabled: !!currentCommentSelected?.platform_comment_id,
    throwOnError: true,
  });

  useEffect(() => {
    setCommentData(data?.data ?? null);
  }, [data?.data, currentCommentSelected?.platform_comment_id]);

  return {
    commentData,
    isLoadingCommentData: isLoading,
    ...query,
  };
}
