import {TYPES, container} from '@app/common/inversify.config';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {useEffect} from 'react';
import GetSelectedAccountUseCase from '@app/features/accounts/domain/use_cases/getSelectedAccountUseCase';
import useMyData from '@app/features/users/presentation/hooks/useMyData';
import {useEventTrack} from '@app/common/hooks/useEventTrack';

const getSelectedAccountUseCase = container.get<GetSelectedAccountUseCase>(
  TYPES.GetSelectedAccountUseCase,
);

export default function useSelectedAccount() {
  const {
    selectedAccountUuid,
    setSelectedAccountUuid,
    setSelectedAccount,
    selectedAccount,
  } = useAccountStore();
  const {user} = useMyData();
  const {setUserProperties} = useEventTrack();

  useEffect(() => {
    async function getSelectedAccount() {
      const accountUuid = await getSelectedAccountUseCase.execute();

      if (accountUuid) {
        setSelectedAccountUuid(accountUuid);

        const selectedAccount = user?.accounts.find(
          account => account.uuid === accountUuid,
        );

        if (selectedAccount) {
          setSelectedAccount(selectedAccount);
          setUserProperties({
            hasActiveSubscription: selectedAccount.hasActiveSub,
            isKdUser: selectedAccount.hasKdProduct,
          });
        }
      }
    }

    if (!selectedAccountUuid) {
      getSelectedAccount();
    } else {
      const selectedAccount = user?.accounts.find(
        account => account.uuid === selectedAccountUuid,
      );

      if (selectedAccount) {
        setSelectedAccount(selectedAccount);
        setUserProperties({
          hasActiveSubscription: selectedAccount.hasActiveSub,
          isKdUser: selectedAccount.hasKdProduct,
        });
      }
    }
  }, [user?.accounts, selectedAccountUuid]);

  return {selectedAccountUuid, selectedAccount};
}
