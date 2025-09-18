import '@app/common/utils/i18n';
import {
  AuthState,
  useAuthStore,
} from '@app/features/auth/presentation/stores/authStore';
import 'react-native-gesture-handler';
import SplashScreen from './components/SplashScreen';
import useSession from '@app/features/auth/presentation/hooks/useSession';
import UnauthenticatedManager from '@app/common/UnauthenticatedManager';
import useAppVersionChecker from '@app/features/appVersionChecker/presentation/hooks/useAppVersionChecker';
import {UpdateState} from './utils/AppVersionCheckerUtils';
import AppVersionCheckerScreen from '@app/features/appVersionChecker/presentation/screens/AppVersionCheckerScreen';
import {useEffect} from 'react';
import useMyData from '../features/users/presentation/hooks/useMyData';

import useSelectedAccount from '../features/accounts/presentation/hooks/useSelectedAccount';
import {useAccountStore} from '../features/accounts/presentation/stores/accountStore';
import AuthenticatedNavigator from './AuthenticatedNavigator';

const AuthScreenManager = () => {
  const getSessionMutation = useSession();
  const {authState} = useAuthStore();
  const {updateState, skipped} = useAppVersionChecker();

  const {user} = useMyData();
  const userAccount = user?.accounts[0];
  const {setSelectedAccountUuid} = useAccountStore();
  const {selectedAccountUuid} = useSelectedAccount();

  useEffect(() => {
    getSessionMutation.mutate();
  }, []);

  useEffect(() => {
    if (userAccount && !selectedAccountUuid && userAccount.uuid) {
      setSelectedAccountUuid(userAccount.uuid);
    }
  }, [userAccount, selectedAccountUuid, setSelectedAccountUuid]);

  const shouldRenderAppVersionChecker =
    (updateState === UpdateState.OPTIONAL_UPDATE ||
      updateState === UpdateState.MANDATORY_UPDATE) &&
    !skipped;

  if (shouldRenderAppVersionChecker) {
    return <AppVersionCheckerScreen />;
  }

  switch (authState) {
    case AuthState.AUTHENTICATED:
      return <AuthenticatedNavigator />;
    case AuthState.UNAUTHENTICATED:
      return <UnauthenticatedManager />;
    default:
      return <SplashScreen />;
  }
};

export default AuthScreenManager;
