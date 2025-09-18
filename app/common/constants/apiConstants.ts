// apiConstants.ts
// Base URL of the API
// TODO: create the variable to setting the base url export
import {BuildType, EnvironmentManager} from '../utils/EnvironmentManager';
import config from 'react-native-config';

export const appConfig = config.APP_CONFIG;
export const isDev = appConfig !== BuildType.PRODUCTION;
export const amplitudeApiKey = config.AMPLITUDE_API_KEY || '';
export const environmentManager = new EnvironmentManager();

export const {
  USER_SERVICE_URL,
  PRODLINE_SERVICE_URL,
  TRACKING_SERVICE_URL,
  INBOX_MANAGER_SERVICE_URL,
  TOOLING_SERVICE_URL,
  SCORING_SERVICE_URL,
  PUSH_NOTIFICATIONS_SERVICE_URL,
  NOTIFICATIONS_CENTER_SERVICE_URL,
} = environmentManager.getServiceUrls();

// Other API related constants can be added here
// For example, endpoints: create as much variables as you need
// ... more endpoints as needed

// You can also include default configuration settings
// For example, default headers for API requests
export const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
  // Add other default headers as required
};

// If you have authentication tokens or other sensitive data,
// consider retrieving them from environment variables or secure storage
// Example:
// export const AUTH_TOKEN = process.env.AUTH_TOKEN;

// Any other API-related constants that your application may need

export enum ApiResponseErrors {
  NotFound = 'not-found',
  Unauthorized = 'unauthorized',
  Forbidden = 'forbidden',
  BadRequest = 'bad-request',
  InternalServerError = 'internal-server-error',
  Unknown = 'unknown',
}
