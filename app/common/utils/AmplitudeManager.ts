import * as amplitude from '@amplitude/analytics-react-native';
import {amplitudeApiKey} from '../constants/apiConstants';
import {injectable} from 'inversify';
import {
  Identify,
  identify,
  reset,
  setUserId,
} from '@amplitude/analytics-react-native';

export interface EventTrackerManager {
  trackEvent: (eventName: string, eventProperties: any) => void;
  setUserProperties: (values: Record<string, string | boolean>) => void;
  resetUser: () => void;
}

@injectable()
class AmplitudeEventTrackerImpl implements EventTrackerManager {
  private apiKey = amplitudeApiKey;
  private readonly amplitudeInstance = amplitude;
  constructor() {
    if (!__DEV__) {
      this.amplitudeInstance.init(this.apiKey);
    }
  }

  getInstance() {
    return this.amplitudeInstance;
  }

  trackEvent(
    eventName: string,
    eventProperties: Record<string, any> | undefined,
  ) {
    this.amplitudeInstance.logEvent(eventName, eventProperties);
  }

  setUserProperties(values: Record<string, string | boolean>) {
    if (__DEV__) {
      return;
    }

    const identifyEvent = new Identify();

    Object.entries(values).forEach(([key, value]) => {
      if (key === 'userId') {
        setUserId(value as string);
      } else {
        identifyEvent.set(key, value);
      }
    });

    identify(identifyEvent);
  }

  resetUser() {
    if (__DEV__) {
      return;
    }

    reset();
  }
}

export default AmplitudeEventTrackerImpl;
