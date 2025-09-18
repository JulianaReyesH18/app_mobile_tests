import {PlatformNamesEnum} from '@app/features/inbox/domain/entities/SummaryPlatform';
import {NavigationProp} from '@react-navigation/native';

export enum InboxScreenRouteConstants {
  InboxDetailScreen = 'InboxDetailScreen',
  CommentDetailScreen = 'CommentDetailScreen',
}

export type InboxStackParamList = {
  readonly SocialMediaConnectScreen: {
    uri: string;
    title?: string;
    platform: PlatformNamesEnum;
  };
  readonly InboxDetailScreen: undefined;
  readonly CommentDetailScreen: undefined;
};

export type InboxStackNavigation = NavigationProp<InboxStackParamList>;

export default InboxScreenRouteConstants;
