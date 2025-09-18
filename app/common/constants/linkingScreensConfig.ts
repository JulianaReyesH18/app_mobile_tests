import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import ProposalScreenRouteConstants from '@app/common/navigation/proposal_stack_navigator/types';
import {AppTabRouteConstants} from '../navigation/app_tab_navigator/types';

export const STACKS = {
  VIEW_PROPOSAL: 'view-proposal',
};

export const ROUTES = {
  VIEW_ALL_PROPOSALS: 'view-all-proposals',
  VIEW_PROPOSAL_SCREEN: 'view-proposal-screen/:proposalId',
  VIEW_CONVERSATION_SCREEN: 'view-conversation-screen/:proposalId',
  VIEW_BRIEF_SCREEN: 'view-brief-screen',
  VIEW_HOME_SCREEN: 'view-home-screen',
};

export const LINKING_SCREENS_TAB_BAR = {
  [ScreenRouteConstants.AppTabNavigation]: {
    path: '',
    screens: {
      [AppTabRouteConstants.Proposals]: {
        path: ROUTES.VIEW_ALL_PROPOSALS,
      },
      [AppTabRouteConstants.Home]: {
        path: ROUTES.VIEW_HOME_SCREEN,
      },
    },
  },
  [ScreenRouteConstants.ViewProposal]: {
    path: STACKS.VIEW_PROPOSAL,
    screens: {
      [ProposalScreenRouteConstants.ViewProposalScreen]:
        ROUTES.VIEW_PROPOSAL_SCREEN,
      [ProposalScreenRouteConstants.ConversationScreen]:
        ROUTES.VIEW_CONVERSATION_SCREEN,
    },
  },
  [ScreenRouteConstants.BriefScreen]: {
    path: ROUTES.VIEW_BRIEF_SCREEN,
  },
};

export const LINKING_SCREENS = {
  [ScreenRouteConstants.AllProposalsScreen]: {
    path: ROUTES.VIEW_ALL_PROPOSALS,
  },
  [ScreenRouteConstants.ViewProposal]: {
    path: STACKS.VIEW_PROPOSAL,
    screens: {
      [ProposalScreenRouteConstants.ViewProposalScreen]:
        ROUTES.VIEW_PROPOSAL_SCREEN,
      [ProposalScreenRouteConstants.ConversationScreen]:
        ROUTES.VIEW_CONVERSATION_SCREEN,
    },
  },
  [ScreenRouteConstants.BriefScreen]: {
    path: ROUTES.VIEW_BRIEF_SCREEN,
  },
  [ScreenRouteConstants.HomeScreen]: {
    path: ROUTES.VIEW_HOME_SCREEN,
  },
};
