import remoteConfig, {
  FirebaseRemoteConfigTypes,
} from '@react-native-firebase/remote-config';
import Sentry from '../sentry';
import {
  DefaultRemoteConfig,
  remoteConfigCacheExpirationInSeconds,
  RemoteConfigKeys,
} from './constants';

class RemoteConfig {
  private readonly config: FirebaseRemoteConfigTypes.Module;

  constructor() {
    this.config = remoteConfig();
  }

  async init() {
    try {
      await this.config.reset();
      await this.config.setDefaults(DefaultRemoteConfig);
      await this.config.fetch(remoteConfigCacheExpirationInSeconds);
      await this.config.activate();
    } catch (e) {
      Sentry.captureException(e);
    }
  }

  getRemoteValue(key: RemoteConfigKeys): FirebaseRemoteConfigTypes.ConfigValue {
    return this.config.getValue(key);
  }
}
const remoteConfigInstance = new RemoteConfig();

export default remoteConfigInstance;
