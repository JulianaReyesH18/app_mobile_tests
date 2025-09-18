import {
  keepPreviousData,
  useInfiniteQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';

import GetNotificationsUseCase from '../../use_cases/getNotificationsUseCase';
import {useEffect, useMemo} from 'react';
import {groupNotificationsBySection} from '@app/common/utils/NotificationUtils';
import {UTCDate} from '@date-fns/utc';
import {useTranslation} from 'react-i18next';

const getNotificationsUseCase = container.get<GetNotificationsUseCase>(
  TYPES.GetNotificationsUseCase,
);

const DEFAULT_PAGE_SIZE = 10;
const DEFAULT_PAGE = 1;

const DefaultResponse = {
  results: [],
  total: 0,
  current_page: 1,
  has_next: false,
  has_previous: false,
  total_pages: 1,
};

export default function useAllNotifications() {
  const {selectedAccountUuid: accountUuid} = useAccountStore();
  const {t} = useTranslation();
  const queryClient = useQueryClient();

  async function getNotifications(pageParam: {
    page: number;
    page_size: number;
  }) {
    if (accountUuid === null) {
      return null;
    }

    const response = await getNotificationsUseCase.execute({
      accountUuid,
      page: pageParam.page,
      size: pageParam.page_size,
    });

    return response.data ?? DefaultResponse;
  }
  const removeQuery = () => {
    queryClient.removeQueries({
      queryKey: getQueryKey({
        accountUuid,
      }),
    });
  };

  const notificationsQuery = useInfiniteQuery({
    queryKey: getQueryKey({accountUuid}),
    queryFn: ({
      pageParam = {page: DEFAULT_PAGE, page_size: DEFAULT_PAGE_SIZE},
    }) => getNotifications(pageParam),
    initialPageParam: {page: DEFAULT_PAGE, page_size: DEFAULT_PAGE_SIZE},
    placeholderData: keepPreviousData,
    enabled: !!accountUuid,
    throwOnError: true,
    getNextPageParam: currentPage => {
      if (currentPage?.has_next) {
        return {
          page: currentPage.current_page + 1,
          page_size: DEFAULT_PAGE_SIZE,
        };
      }
      return undefined;
    },
  });

  const notifications = notificationsQuery.data?.pages.flatMap(
    page => page?.results || [],
  );

  const groupNotificationsByDate = useMemo(() => {
    if (!notifications) return [];
    return groupNotificationsBySection(notifications, new UTCDate(), t);
  }, [notifications, t]);

  useEffect(() => {
    return () => {
      removeQuery();
    };
  }, []);

  return {
    groupNotificationsByDate,
    ...notificationsQuery,
  };
}

const getQueryKey = ({accountUuid}: {accountUuid: string | null}) => [
  'notifications',
  accountUuid,
];

useAllNotifications.getQueryKey = getQueryKey;
