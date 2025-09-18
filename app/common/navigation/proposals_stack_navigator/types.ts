import {NavigationProp} from '@react-navigation/native';

enum ProposalsScreenRouteConstants {
  AllProposalsScreen = 'AllProposalsScreen',
}

export type ProposalsStackParamList = {
  readonly AllProposalsScreen: {fromTab?: boolean} | undefined;
};

export type ProposalsStackNavigation = NavigationProp<ProposalsStackParamList>;

export default ProposalsScreenRouteConstants;
