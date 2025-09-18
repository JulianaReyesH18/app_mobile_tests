import * as Sentry from '@sentry/react-native';
import config from 'react-native-config';
import {appConfig} from '../constants/apiConstants';
import {BuildType} from './EnvironmentManager';

export const sentryDsn = config.SENTRY_DSN;

const getSentryInitConfig = () => {
  const environment = appConfig;
  const config = {dsn: sentryDsn, environment};
  switch (appConfig) {
    case BuildType.DEVELOPMENT:
      return {
        ...config,
        sampleRate: 0,
      };
    case BuildType.PRODUCTION:
      return {
        ...config,
        sampleRate: 0.5,
      };

    case BuildType.STAGING:
      return {
        ...config,
        sampleRate: 0.2,
      };
    default:
      return {
        ...config,
        sampleRate: 0,
      };
  }
};

Sentry.init(getSentryInitConfig());

export default Sentry;
