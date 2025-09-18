import {NavigationProp} from '@react-navigation/native';

enum DigitalIdentityScreenRouteConstants {
  DigitalIdentityScreen = 'DigitalIdentityScreen',
}

export type DigitalIdentityStackParamList = {
  readonly DigitalIdentityScreen: {
    tab: 'business' | 'communication' | 'targetAudience' | undefined;
  };
};

export type DigitalIdentityStackNavigation =
  NavigationProp<DigitalIdentityStackParamList>;

export default DigitalIdentityScreenRouteConstants;
