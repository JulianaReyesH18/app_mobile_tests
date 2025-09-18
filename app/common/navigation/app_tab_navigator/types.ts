import {NavigationProp} from '@react-navigation/native';

export type AppTabParamList = {
  readonly Home: undefined;
  readonly Proposals: undefined;
  readonly Schedule: undefined;
  readonly Inbox: undefined;
  readonly Profile: undefined;
  readonly DigitalAssets: undefined;
};

export type AppTabNavigation = NavigationProp<AppTabParamList>;

export enum AppTabRouteConstants {
  Home = 'Home',
  Proposals = 'Proposals',
  Schedule = 'Schedule',
  Inbox = 'Inbox',
  DigitalAssets = 'DigitalAssets',
}
