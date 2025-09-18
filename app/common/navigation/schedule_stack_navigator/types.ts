import {NavigationProp} from '@react-navigation/native';

enum ScheduleScreenRouteConstants {
  ScheduleScreen = 'ScheduleScreen',
  ScheduleProposalPreviewScreen = 'ScheduleProposalPreviewScreen',
}

export type ScheduleStackParamList = {
  readonly ScheduleScreen: undefined;
  readonly ScheduleProposalPreviewScreen: {
    proposalUuid: string;
  };
};

export type ScheduleStackNavigation = NavigationProp<ScheduleStackParamList>;

export default ScheduleScreenRouteConstants;
