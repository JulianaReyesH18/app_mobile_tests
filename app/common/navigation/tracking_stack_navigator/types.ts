import {NavigationProp} from '@react-navigation/native';

enum TrackingScreenRouteConstants {
  ProjectsListScreen = 'ProjectsListScreen',
  ProjectDetailScreen = 'ProjectDetailScreen',
  TermsAndConditionsKitDigitalScreen = 'TermsAndConditionsKitDigitalScreen',
  VideoPlayerScreen = 'VideoPlayerScreen',
}

export type TrackingStackParamList = {
  readonly ProjectsListScreen: undefined;
  readonly ProjectDetailScreen: undefined;
  readonly TermsAndConditionsKitDigitalScreen: undefined;
  readonly VideoPlayerScreen: {videoUrl: string; title?: string};
};

export type TrackingStackNavigation = NavigationProp<TrackingStackParamList>;

export default TrackingScreenRouteConstants;
