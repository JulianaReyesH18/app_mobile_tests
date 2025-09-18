import {TYPES, container} from '@app/common/inversify.config';
import SaveSelectedAccountUseCase from '@app/features/accounts/domain/use_cases/saveSelectedAccountUseCase';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {useMutation} from '@tanstack/react-query';

const saveSelectedAccountUseCase = container.get<SaveSelectedAccountUseCase>(
  TYPES.SaveSelectedAccountUseCase,
);

export default function useSaveSelectedAccount() {
  const {setSelectedAccountUuid} = useAccountStore();

  const saveSelectedAccountMutation = useMutation({
    mutationFn: (accountUuid: string) =>
      saveSelectedAccountUseCase.execute(accountUuid),
    onSuccess: (_, accountUuid) => setSelectedAccountUuid(accountUuid),
  });

  return {saveSelectedAccountMutation};
}
