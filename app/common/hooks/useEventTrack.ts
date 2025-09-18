import {
  CategoryKeys,
  CombinedEventNames,
  EventNames,
} from '../constants/EventNames';
import {appConfig} from '../constants/apiConstants';
import {TYPES, container} from '../inversify.config';
import {EventTrackerManager} from '../utils/AmplitudeManager';

const eventTrackerInstance = container.get<EventTrackerManager>(
  TYPES.AmplitudeEventTrackerImpl,
);

const mandatoryEventProperties = {
  environment: appConfig,
};

type UserProperties = {
  userId: string;
  email: string;
  phoneNumber: string;
  hasActiveSubscription: boolean;
  isKdUser: boolean;
};

export const useEventTrack = () => {
  const trackEvent = (
    eventName: CombinedEventNames,
    eventProperties?: Record<string, any> | undefined,
  ) => {
    const [category, eventKey] = eventName.split('.') as [
      CategoryKeys,
      keyof (typeof EventNames)[CategoryKeys],
    ];
    if (EventNames[category] && EventNames[category][eventKey]) {
      const eventDescription = EventNames[category][eventKey] as string;
      eventTrackerInstance.trackEvent(eventDescription, {
        ...eventProperties,
        ...mandatoryEventProperties,
      });
    } else {
      console.log('Invalid event name provided.');
    }
  };

  const setUserProperties = (values: Partial<UserProperties>) => {
    eventTrackerInstance.setUserProperties(values);
  };

  const resetUserProperties = () => {
    eventTrackerInstance.resetUser();
  };

  return {trackEvent, setUserProperties, resetUserProperties};
};
