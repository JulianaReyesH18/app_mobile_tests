import {useEffect, useRef, useState} from 'react';
import {AppState} from 'react-native';

interface UseAppStateProps {
  onAppComingFromBackground?: () => void;
}

const useAppState = ({onAppComingFromBackground}: UseAppStateProps) => {
  const appState = useRef(AppState.currentState);
  const [_appStateVisible, setAppStateVisible] = useState(appState.current);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      const appIsComingFromBackground =
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active';
      if (appIsComingFromBackground) {
        onAppComingFromBackground?.();
      }

      appState.current = nextAppState;
      setAppStateVisible(appState.current);
    });

    return () => {
      subscription.remove();
    };
  }, [onAppComingFromBackground]);

  return {
    appState: appState.current,
  };
};

export default useAppState;
