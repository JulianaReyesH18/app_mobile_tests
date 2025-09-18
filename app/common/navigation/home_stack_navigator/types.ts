import {NavigationProp} from '@react-navigation/native';

enum HomeScreenRouteConstants {
  HomeScreen = 'HomeScreen',
  AllProposalsScreen = 'AllProposalsScreen',
}

export type HomeStackParamList = {
  readonly HomeScreen: undefined;
};

export type HomeStackNavigation = NavigationProp<HomeStackParamList>;

export default HomeScreenRouteConstants;
