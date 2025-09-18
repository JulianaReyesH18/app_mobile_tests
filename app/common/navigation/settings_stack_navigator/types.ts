import {NavigationProp} from '@react-navigation/native';
import {PlatformNamesEnum} from '@app/features/inbox/domain/entities/SummaryPlatform.ts';

enum SettingsScreenRouteConstants {
  SettingsDetailScreen = 'SettingsDetailScreen',
}

export type SettingsStackParamList = {
  readonly SettingsDetailScreen: undefined;
  readonly SocialMediaConnectScreen: {
    uri: string;
    title?: string;
    platform: PlatformNamesEnum;
  };
};

export type SettingsStackNavigation = NavigationProp<SettingsStackParamList>;

export default SettingsScreenRouteConstants;
