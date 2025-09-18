import {MessageAttachment} from '@app/features/proposals/domain/entities/ProposalFeedbackMessage';
import {NavigationProp} from '@react-navigation/native';

enum ProposalScreenRouteConstants {
  ViewProposalScreen = 'ViewProposalScreen',
  UploadImageScreen = 'UploadImageScreen',
  ConversationScreen = 'ConversationScreen',
  AttachmentsScreen = 'AttachmentsScreen',
  StoryProposalPreviewScreen = 'StoryProposalPreviewScreen',
  VideoAdjustmentsScreen = 'VideoAdjustmentsScreen',
  MarkVideoChangesScreen = 'MarkVideoChangesScreen',
  MultipleMediaProposalPreviewScreen = 'MultipleMediaProposalPreviewScreen',
}

export type ProposalStackParamList = {
  readonly ViewProposalScreen: {
    proposalId?: string;
  };
  readonly UploadImageScreen: undefined;
  readonly ConversationScreen: {
    proposalId?: string;
    fromChangeRequest?: boolean;
  };
  readonly AttachmentsScreen: {
    media: MessageAttachment[];
  };
  readonly StoryProposalPreviewScreen: undefined;
  readonly VideoAdjustmentsScreen: undefined;
  readonly MarkVideoChangesScreen: undefined;
  readonly MultipleMediaProposalPreviewScreen: undefined;
};

export type ProposalStackNavigation = NavigationProp<ProposalStackParamList>;

export default ProposalScreenRouteConstants;
