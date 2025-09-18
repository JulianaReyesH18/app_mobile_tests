import CompetitorsScreenRouteConstants from '@app/common/navigation/competitors_stack_navigator/types';
import ProposalScreenRouteConstants from '@app/common/navigation/proposal_stack_navigator/types';
import TrackingScreenRouteConstants from '@app/common/navigation/tracking_stack_navigator/types';
import InboxScreenRouteConstants from '@app/common/navigation/inbox_stack_navigator/types';
import SettingsScreenRouteConstants from '@app/common/navigation/settings_stack_navigator/types';
import VideoTutorialScreenRouteConstants from '@app/common/navigation/vide_tutorial_navigator/types';
import DigitalAssetsScreenRouteConstants from '@app/common/navigation/digital_assets_stack_navigator/types';

import {
  VerificationCodeChannel,
  VerificationCodeType,
} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import {NavigationProp} from '@react-navigation/native';
import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';

export type RootStackParamList = {
  readonly AuthScreenManager: undefined;
  readonly WelcomeScreen: undefined;
  readonly LoginScreen: undefined;
  readonly ForgotPasswordScreen: undefined;
  readonly VerifyAccountScreen: undefined;
  readonly VerifyCodeScreen: undefined;
  readonly VerifyAccountCodeScreen:
    | {flowType: VerificationCodeType; otpChannel?: VerificationCodeChannel}
    | undefined;
  readonly ChangePasswordScreen: undefined;
  readonly HomeScreen: undefined;
  readonly UpdateLogoScreen: undefined;
  readonly AllProposalsScreen: {fromTab?: boolean} | undefined;
  readonly ViewProposal:
    | {
        screen: ProposalScreenRouteConstants;
        params?: {proposalId?: string; fromChangeRequest?: boolean};
      }
    | undefined;
  readonly EditProposalScreen: undefined;
  readonly PhotoEditScreen: undefined;
  readonly EditCaptionProposalScreen: undefined;
  readonly SelectDateTimeScreen: undefined;
  readonly PDFViewerScreen: {uri: string};
  readonly WebViewScreen: {uri: string; title?: string};
  readonly ActionsListScreen: undefined;
  readonly ActionsDetailScreen: {proposalUuid: string};
  readonly TrackingScreen: {screen: TrackingScreenRouteConstants} | undefined;
  readonly CreatePasswordScreen: {flowType: VerificationCodeType} | undefined;
  readonly CompetitorsScreen:
    | {screen: CompetitorsScreenRouteConstants}
    | undefined;
  readonly YourServicesScreen: undefined;
  readonly DigitalIdentityScreen: {
    tab: 'business' | 'communication' | 'targetAudience' | undefined;
  };
  readonly SettingsScreen: {screen: SettingsScreenRouteConstants} | undefined;
  readonly InboxScreen: {screen: InboxScreenRouteConstants} | undefined;
  readonly SocialMediaConnectScreen: {
    uri: string;
    title?: string;
    platform: string;
  };
  readonly NotificationCenterScreen: undefined;
  readonly WebChangesRequestScreen: {hasAccess: boolean} | undefined;
  readonly GalleryScreen: undefined;
  readonly BriefScreen: undefined;
  readonly ScheduleScreen: undefined;
  readonly ScheduleProposalPreviewScreen: {proposalUuid: string};
  readonly BriefOnboardingScreen: undefined;
  readonly AppTabNavigation: undefined;
  readonly VideoTutorialStack:
    | {screen: VideoTutorialScreenRouteConstants}
    | undefined;
  readonly Proposals: undefined;
  readonly DigitalAssetsScreen:
    | {screen: DigitalAssetsScreenRouteConstants}
    | undefined;
  readonly ChangeRequestModalScreen: {proposal: ProposalEntity};
  readonly DiscardChangeRequestModalScreen: {
    feedbackGiven: boolean;
  };
};

export type StackNavigation = NavigationProp<RootStackParamList>;
