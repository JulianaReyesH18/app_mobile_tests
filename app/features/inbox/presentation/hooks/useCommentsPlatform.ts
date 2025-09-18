import {container, TYPES} from '@app/common/inversify.config';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {
  CommentPlatform,
  CommentPlatformEntity,
} from '@app/features/inbox/domain/entities/CommentPlatform';
import GetCommentsPlatformUseCase from '@app/features/inbox/domain/use_cases/getCommentsPlatformUseCase';
import {
  SocialFilterType,
  useInboxPlatformStore,
} from '@app/features/inbox/presentation/stores/InboxPlatformStore';
import {keepPreviousData, useInfiniteQuery} from '@tanstack/react-query';
import {useEffect} from 'react';

const getCommentsPlatformUseCase = container.get<GetCommentsPlatformUseCase>(
  TYPES.GetCommentsPlatformUseCase,
);

const DEFAULT_PAGE_SIZE = 10;

export default function useCommentsPlatform() {
  const {selectedAccount} = useAccountStore();
  const {setCommentsPlatform, currentFilter} = useInboxPlatformStore();

  const responseDefault: CommentPlatform = {
    comments: {
      comments: [],
      pagination: {
        current_page: 1,
        page_size: 10,
        total_comments: 0,
        total_pages: 0,
      },
    },
  };

  async function getCommentsPlatform(pageParam: {
    page: number;
    page_size: number;
  }) {
    if (!selectedAccount) return responseDefault;

    const commentsPlatformResponse = await getCommentsPlatformUseCase.execute({
      platform:
        currentFilter === SocialFilterType.ALL
          ? undefined
          : currentFilter.toLowerCase(),
      accountId: selectedAccount?.uuid!,
      page: pageParam.page,
      pageSize: pageParam.page_size,
    });

    return commentsPlatformResponse.data ?? responseDefault;
  }

  const query = useInfiniteQuery({
    queryKey: ['comments', currentFilter, selectedAccount?.uuid],
    queryFn: ({pageParam = {page: 1, page_size: DEFAULT_PAGE_SIZE}}) =>
      getCommentsPlatform(pageParam),
    initialPageParam: {page: 1, page_size: DEFAULT_PAGE_SIZE},
    placeholderData: keepPreviousData,
    enabled: !!selectedAccount && !!selectedAccount?.uuid,
    throwOnError: true,
    getNextPageParam: currentPage => {
      if (
        currentPage.comments.pagination.current_page <
        currentPage.comments.pagination.total_pages
      ) {
        return {
          page: currentPage.comments.pagination.current_page + 1,
          page_size: DEFAULT_PAGE_SIZE,
        };
      }
    },
    getPreviousPageParam: currentPage => {
      if (currentPage.comments.pagination.current_page > 1) {
        return {
          page: currentPage.comments.pagination.current_page - 1,
          page_size: DEFAULT_PAGE_SIZE,
        };
      }
    },
  });

  const refetchComments = () => {
    query.refetch();
  };

  useEffect(() => {
    if (query.data) {
      const pages = query.data.pages.reduce<CommentPlatformEntity[]>(
        (acc, page) => {
          return [...acc, ...page.comments.comments];
        },
        [],
      );

      setCommentsPlatform(pages);
    }
  }, [query.data]);

  return {
    commentsPlatform: query.data ?? responseDefault,
    refetchComments,
    ...query,
  };
}
