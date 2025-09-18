import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed} from '@app/common/resources/DataState';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {DeleteAccountPlatformEntityResponse} from '@app/features/inbox/domain/entities/LoginPlatform';
import useSummaryPlatform from '@app/features/inbox/presentation/hooks/useSummaryPlatform';
import {useMutation} from '@tanstack/react-query';
import {PlatformNamesEnum} from '../../domain/entities/SummaryPlatform';
import DeleteSocialAccountUseCase from '../../domain/use_cases/deleteSocialAccountUseCase';

const deleteSocialAccountUseCase = container.get<DeleteSocialAccountUseCase>(
  TYPES.DeleteSocialAccountUseCase,
);

export default function useDeleteAccountPlatform() {
  const {selectedAccount} = useAccountStore();
  const {refetch: refetchSummary} = useSummaryPlatform();

  async function deleteAccountPlatform(platform: PlatformNamesEnum) {
    deleteSocialAccountUseCase.defineStrategy(platform);

    const response = await deleteSocialAccountUseCase.execute({
      accountId: selectedAccount?.uuid,
    });

    if (response instanceof DataFailed) {
      throw response;
    }

    return response.data;
  }

  const mutation = useMutation<
    DeleteAccountPlatformEntityResponse | null,
    Error,
    PlatformNamesEnum
  >({
    mutationFn: values => deleteAccountPlatform(values),
    onSuccess: () => {
      refetchSummary();
    },
  });

  return {
    deleteAccountPlatform: mutation,
  };
}
