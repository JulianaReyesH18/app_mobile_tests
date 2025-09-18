import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import GetPendingNotificationsUseCase from '../../use_cases/getPendingNotificationsUseCase';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';

const getPendingNotificationsUseCase =
  container.get<GetPendingNotificationsUseCase>(
    TYPES.GetPendingNotificationsUseCase,
  );

const POLLING_TIME = 5 * 60 * 1000;

export default function usePendingNotifications() {
  const {selectedAccountUuid: accountUuid} = useAccountStore();

  const pendingNotificationsQuery = useQuery({
    queryKey: ['pendingNotifications', accountUuid],
    queryFn: async () =>
      getPendingNotificationsUseCase.execute({
        accountUuid: accountUuid || '',
      }),
    placeholderData: keepPreviousData,
    enabled: !!accountUuid,
    refetchInterval: POLLING_TIME,
    refetchIntervalInBackground: true,
  });

  const pendingNotifications =
    pendingNotificationsQuery.data?.data?.pending_notifications;

  return {
    pendingNotificationsCount: pendingNotifications,
    hasPendingNotifications: (pendingNotifications ?? 0) > 0,
    ...pendingNotificationsQuery,
  };
}

const getQueryKey = ({accountUuid}: {accountUuid: string | null}) => [
  'pendingNotifications',
  accountUuid,
];

usePendingNotifications.getQueryKey = getQueryKey;
