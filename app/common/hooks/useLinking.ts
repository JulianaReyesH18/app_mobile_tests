import {useCallback} from 'react';
import {Linking} from 'react-native';
import messaging from '@react-native-firebase/messaging';
import {APP_URL_PREFIXES} from '@app/common/constants/appConstants';
import {
  LINKING_SCREENS,
  LINKING_SCREENS_TAB_BAR,
} from '@app/common/constants/linkingScreensConfig';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';

interface LinkingProps {
  callback?: () => void;
}

const useLinking = ({callback}: LinkingProps) => {
  const {setSelectedAccountUuid, selectedAccountUuid} = useAccountStore();

  const subscribe = useCallback(
    (listener: (url: string) => void) => {
      const onReceiveURL = ({url}: {url: string}) => {
        listener(url);
      };
      const subscription = Linking.addEventListener('url', onReceiveURL);
      const unsubscribeNotification = messaging().onNotificationOpenedApp(
        message => {
          const url = message.data?.url;
          const account_uuid = message.data?.account_uuid;

          callback?.();
          if (account_uuid !== selectedAccountUuid) {
            setSelectedAccountUuid(account_uuid as string);
          }

          if (url) {
            listener(url as string);
          }
        },
      );

      return () => {
        subscription.remove();
        unsubscribeNotification();
      };
    },
    [selectedAccountUuid, setSelectedAccountUuid, callback],
  );

  const linkingConfig = {
    prefixes: [APP_URL_PREFIXES],
    config: {
      screens: LINKING_SCREENS_TAB_BAR,
    },
    subscribe,
  };

  return {
    linkingConfig,
  };
};

export default useLinking;
