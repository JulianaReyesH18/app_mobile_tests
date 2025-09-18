import {
  DefaultRemoteConfig,
  RemoteConfigKeys,
} from '../utils/RemoteConfig/constants';
import remoteConfigInstance from '../utils/RemoteConfig/RemoteConfig';

type FeatureType = boolean | number | string;
const useEnableFeatures = () => {
  const keys = [
    RemoteConfigKeys.EnableCompetitors,
    RemoteConfigKeys.EnableAppSchedule,
    RemoteConfigKeys.EnablePremiumProposals,
    RemoteConfigKeys.EnableInstagramSSO,
    RemoteConfigKeys.EnableFacebookSSO,
    RemoteConfigKeys.EnableNotificationsCenter,
    RemoteConfigKeys.EnableCancelSubscriptionFlow,
    RemoteConfigKeys.EnableWebChangesRequestApp,
    RemoteConfigKeys.EnableGallery,
    RemoteConfigKeys.EnablePdfThumbnail,
    RemoteConfigKeys.EnableInAppBrief,
    RemoteConfigKeys.EnableInAppGalleryDemo,
    RemoteConfigKeys.EnableInAppHomeDemo,
    RemoteConfigKeys.EnableProposalsDemo,
    RemoteConfigKeys.EnableVideoOnboarding,
    RemoteConfigKeys.EnableInAppClientFeedback,
    RemoteConfigKeys.EnableTabBarNavigation,
    RemoteConfigKeys.EnableDigitalAssets,
  ];

  const features: Record<RemoteConfigKeys, FeatureType> = keys.reduce(
    (acc, key) => {
      const defaultValue = DefaultRemoteConfig[key];

      if (typeof defaultValue === 'boolean') {
        acc[key] = remoteConfigInstance.getRemoteValue(key).asBoolean();
      } else if (typeof defaultValue === 'number') {
        acc[key] = remoteConfigInstance.getRemoteValue(key).asNumber();
      } else if (typeof defaultValue === 'string') {
        acc[key] = remoteConfigInstance.getRemoteValue(key).asString();
      } else {
        acc[key] = (defaultValue as FeatureType) ?? false;
      }

      return acc;
    },
    {} as Record<RemoteConfigKeys, FeatureType>,
  );

  return {
    enableAppSchedule: features[RemoteConfigKeys.EnableAppSchedule],
    enableCompetitors: features[RemoteConfigKeys.EnableCompetitors],
    enablePremiumProposals: features[RemoteConfigKeys.EnablePremiumProposals],
    enableInstagramSSO: features[RemoteConfigKeys.EnableInstagramSSO],
    enableFacebookSSO: features[RemoteConfigKeys.EnableFacebookSSO],
    enableNotificationsCenter:
      features[RemoteConfigKeys.EnableNotificationsCenter],
    enableCancelSubscriptionFlow:
      features[RemoteConfigKeys.EnableCancelSubscriptionFlow],
    enableWebChangesRequestApp:
      features[RemoteConfigKeys.EnableWebChangesRequestApp],
    enableGallery: features[RemoteConfigKeys.EnableGallery],
    enablePdfThumbnail: features[RemoteConfigKeys.EnablePdfThumbnail],
    enableInAppBrief: features[RemoteConfigKeys.EnableInAppBrief],
    enableInAppGalleryDemo: features[RemoteConfigKeys.EnableInAppGalleryDemo],
    enableInAppHomeDemo: features[RemoteConfigKeys.EnableInAppHomeDemo],
    enableProposalsDemo: features[RemoteConfigKeys.EnableProposalsDemo],
    enableVideoOnboarding: features[RemoteConfigKeys.EnableVideoOnboarding],
    enableInAppClientFeedback:
      features[RemoteConfigKeys.EnableInAppClientFeedback],
    enableTabBarNavigation: features[RemoteConfigKeys.EnableTabBarNavigation],
    enableDigitalAssets: features[RemoteConfigKeys.EnableDigitalAssets],
  };
};

export default useEnableFeatures;
