import {TYPES, container} from '@app/common/inversify.config';
import {useMutation} from '@tanstack/react-query';
import SetNotificationsReadUseCase from '../../use_cases/setNotificationReadUseCase';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';

const setNotificationsReadUseCase = container.get<SetNotificationsReadUseCase>(
  TYPES.SetNotificationsReadUseCase,
);

export default function useSetNotificationsRead() {
  const {selectedAccountUuid} = useAccountStore();
  const setNotificationsReadMutation = useMutation({
    mutationFn: ({accountUuid}: {accountUuid: string}) =>
      setNotificationsReadUseCase.execute({accountUuid}),
  });

  const markNotificationsAsRead = (onSuccess?: () => void) => {
    if (!selectedAccountUuid) return;

    setNotificationsReadMutation.mutate(
      {accountUuid: selectedAccountUuid},
      {
        onSuccess: () => {
          onSuccess?.();
        },
        onError: error => {
          console.log('error', error);
        },
      },
    );
  };

  return {markNotificationsAsRead};
}
