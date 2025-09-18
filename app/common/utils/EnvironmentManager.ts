import {MMKVLoader} from 'react-native-mmkv-storage';
import config from 'react-native-config';
import {appConfig} from '../constants/apiConstants';

export const API_BASE_URL_YONE = config.API_BASE_URL_YONE || '';
export const API_BASE_URL_YASUO = config.API_BASE_URL_YASUO || '';
export const INBOX_MANAGER_BASE_URL = config.INBOX_MANAGER_BASE_URL || '';

export enum Environment {
  YASUO,
  YONE,
}

export const enum BuildType {
  DEVELOPMENT = 'development',
  PRODUCTION = 'production',
  STAGING = 'staging',
}

const environmentStorageKey = 'environment';

export class EnvironmentManager {
  public API_BASE_URL = '';
  public INBOX_MANAGER_BASE_URL = '';
  private storage = new MMKVLoader().initialize();

  constructor() {
    const environment = this.storage.getString(environmentStorageKey);

    if (appConfig === BuildType.PRODUCTION) {
      this.API_BASE_URL = config.API_BASE_URL || '';
      this.INBOX_MANAGER_BASE_URL = config.INBOX_MANAGER_BASE_URL || '';
      return;
    }

    if (!environment) {
      this.storage.setString(
        environmentStorageKey,
        Environment.YASUO.toString(),
      );
      this.API_BASE_URL = API_BASE_URL_YASUO;
      this.INBOX_MANAGER_BASE_URL = INBOX_MANAGER_BASE_URL;
      return;
    }
    const savedEnvironment = this.storage.getString(environmentStorageKey);
    this.setEnvironment(parseInt(savedEnvironment) as Environment);
  }

  public getEnvironment() {
    return this.storage.getString(environmentStorageKey);
  }

  public setEnvironment(environment: Environment) {
    switch (environment) {
      case Environment.YASUO:
        this.API_BASE_URL = API_BASE_URL_YASUO;
        this.INBOX_MANAGER_BASE_URL = INBOX_MANAGER_BASE_URL;
        this.storage.setString(
          environmentStorageKey,
          Environment.YASUO.toString(),
        );
        break;
      case Environment.YONE:
        this.API_BASE_URL = API_BASE_URL_YONE;
        this.storage.setString(
          environmentStorageKey,
          Environment.YONE.toString(),
        );
        break;
    }
  }

  public getServiceUrls() {
    return {
      USER_SERVICE_URL: `${this.API_BASE_URL}/auth/api/v1`,
      PRODLINE_SERVICE_URL: `${this.API_BASE_URL}/prod-line`,
      TRACKING_SERVICE_URL: `${this.API_BASE_URL}/tracking`,
      INBOX_MANAGER_SERVICE_URL: `https://eu.api.orbidi.com/inbox-manager`,
      TOOLING_SERVICE_URL: `${this.API_BASE_URL}/tooling`,
      SCORING_SERVICE_URL: `${this.API_BASE_URL}/scoring`,
      PUSH_NOTIFICATIONS_SERVICE_URL: `${this.API_BASE_URL}/comms/push-notifications`,
      NOTIFICATIONS_CENTER_SERVICE_URL: `${this.API_BASE_URL}/comms/notification-management/notifications`,
    };
  }
}
