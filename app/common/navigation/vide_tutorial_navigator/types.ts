import {NavigationProp} from '@react-navigation/native';

enum VideoTutorialScreenRouteConstants {
  VideoTutorialWelcomeScreen = 'VideoTutorialWelcomeScreen',
  VideoTutorialScreen = 'VideoTutorialScreen',
}

export type VideoTutorialStackParamList = {
  readonly VideoTutorialWelcomeScreen: undefined;
  readonly VideoTutorialScreen: undefined;
};

export type VideoTutorialStackNavigation =
  NavigationProp<VideoTutorialStackParamList>;

export default VideoTutorialScreenRouteConstants;
