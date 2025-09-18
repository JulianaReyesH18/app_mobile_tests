import {NavigationProp} from '@react-navigation/native';

enum CompetitorsScreenRouteConstants {
  CompetitorsDetailScreen = 'CompetitorsDetailScreen',
  EditCompetitorsScreen = 'EditCompetitorsScreen',
}

export type CompetitorsStackParamList = {
  readonly CompetitorsDetailScreen: undefined;
  readonly EditCompetitorsScreen: undefined;
};

export type CompetitorsStackNavigation =
  NavigationProp<CompetitorsStackParamList>;

export default CompetitorsScreenRouteConstants;
