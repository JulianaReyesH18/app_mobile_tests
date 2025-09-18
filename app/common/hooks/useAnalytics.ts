import analytics from '@react-native-firebase/analytics';
import {useEffect} from 'react';
import {Platform} from 'react-native';
import {UserPropertyNames} from '../constants/analyticsUserProperties';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import {useUserStore} from '@app/features/users/presentation/stores/userStore';

const useAnalytics = () => {
  const {selectedAccount} = useSelectedAccount();
  const {user} = useUserStore();

  useEffect(() => {
    analytics().setUserProperty(UserPropertyNames.platform, Platform.OS);
  }, []);

  useEffect(() => {
    if (selectedAccount) {
      analytics()
        .setUserProperties({
          [UserPropertyNames.kd_products]: selectedAccount?.hasKdProduct
            ? 'true'
            : 'false',
          [UserPropertyNames.sub_active]: selectedAccount?.hasActiveSub
            ? 'true'
            : 'false',
          [UserPropertyNames.current_account]: selectedAccount.uuid,
        })
        .then(() => {
          console.log('Propierties set');
        })
        .catch((error: any) => console.log('error analytics: ', error));
    }
  }, [selectedAccount]);

  useEffect(() => {
    if (user) {
      analytics().setUserProperty(UserPropertyNames.user_uuid, user.id);
    }
  }, [user]);

  const setUserProperty = ({
    propertyName,
    propertyValue,
  }: {
    propertyName: keyof typeof UserPropertyNames;
    propertyValue: string;
  }) => {
    analytics().setUserProperty(propertyName, propertyValue);
  };
  return {setUserProperty};
};

export default useAnalytics;
