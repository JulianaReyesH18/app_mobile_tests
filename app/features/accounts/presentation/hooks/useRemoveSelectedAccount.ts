import {TYPES, container} from '@app/common/inversify.config';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {useMutation} from '@tanstack/react-query';
import RemoveSelectedAccountUseCase from '../../domain/use_cases/removeSelectedAccountUseCase';

const removeSelectedAccountUseCase =
  container.get<RemoveSelectedAccountUseCase>(
    TYPES.RemoveSelectedAccountUseCase,
  );

export default function useRemoveSelectedAccount() {
  const {setSelectedAccountUuid} = useAccountStore();

  const saveSelectedAccountMutation = useMutation({
    mutationFn: () => removeSelectedAccountUseCase.execute(),
    onSuccess: _ => setSelectedAccountUuid(null),
  });

  return {saveSelectedAccountMutation};
}
