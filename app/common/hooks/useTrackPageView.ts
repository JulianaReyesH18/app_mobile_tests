import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {useFocusEffect} from '@react-navigation/native';
import {useCallback} from 'react';
import {CombinedEventNames} from '../constants/EventNames';

export const useTrackPageView = (
  eventName: CombinedEventNames,
  eventProperties?: Record<string, any> | undefined,
) => {
  const {trackEvent} = useEventTrack();
  useFocusEffect(
    useCallback(() => {
      trackEvent(eventName, eventProperties);
    }, [eventName]),
  );
};
