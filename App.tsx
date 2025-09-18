/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import LoadingIndicator from '@app/common/components/LoadingIndicator';
import {useLoadingStore} from '@app/common/stores/loadingStore';
import {init} from '@app/common/utils/i18n';
import Sentry from '@app/common/utils/sentry';
import {BottomSheetModalProvider} from '@gorhom/bottom-sheet';
import {QueryClient} from '@tanstack/react-query';
import {PersistQueryClientProvider} from '@tanstack/react-query-persist-client';
import {useEffect, useState} from 'react';
import {Platform, UIManager} from 'react-native';
import 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import Navigation from './app/common/navigation/navigation';
import {createAsyncStoragePersister} from '@tanstack/query-async-storage-persister';
import AsyncStorage from '@react-native-async-storage/async-storage';
import remoteConfigInstance from './app/common/utils/RemoteConfig/RemoteConfig';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {retry: 1, gcTime: 1000 * 60 * 60 * 24}, // 24 hours}
  },
});

// Configure AsyncStorage as the persistence backend
const asyncStoragePersister = createAsyncStoragePersister({
  storage: AsyncStorage,
});

const App = () => {
  const [translationsLoaded, setTranslationsLoaded] = useState(false);
  const {isLoading, text} = useLoadingStore();

  useEffect(() => {
    remoteConfigInstance.init();

    init().then(() => setTranslationsLoaded(true));
  }, []);

  return translationsLoaded ? (
    <SafeAreaProvider>
      <BottomSheetModalProvider>
        <PersistQueryClientProvider
          client={queryClient}
          persistOptions={{persister: asyncStoragePersister}}>
          {isLoading ? <LoadingIndicator text={text} /> : <Navigation />}
        </PersistQueryClientProvider>
      </BottomSheetModalProvider>
    </SafeAreaProvider>
  ) : null;
};

export default Sentry.wrap(App);
