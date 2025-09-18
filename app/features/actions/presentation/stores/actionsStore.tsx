import {create} from 'zustand';
import {ProposalActionEntity} from '../../domain/entities/Action';
import {ProposalState} from '@app/features/proposals/domain/entities/Proposal';

export enum FilterType {
  ALL = 'ALL',
  CHANGES = 'CHANGES',
  APPROVED = 'APPROVED',
  PUBLISHED = 'PUBLISHED',
  INQUEUE = 'INQUEUE',
  EXPIRED = 'EXPIRED',
}

export const FilterParams: Record<FilterType, string> = {
  [FilterType.ALL]: '',
  [FilterType.CHANGES]: 'feedback',
  [FilterType.APPROVED]: 'approved',
  [FilterType.PUBLISHED]: 'published',
  [FilterType.INQUEUE]: 'pending_to_publish',
  [FilterType.EXPIRED]: 'discarded',
};

export const FilterTypeToTaskStateMap = {
  [FilterType.ALL]: 'ALL',
  [FilterType.CHANGES]: ProposalState.TASK_PENDING_TO_APPLY_CHANGES,
  [FilterType.APPROVED]: ProposalState.TASK_APPROVED,
  [FilterType.PUBLISHED]: ProposalState.TASK_DEPLOYED,
  [FilterType.INQUEUE]: ProposalState.TASK_PENDING_TO_DEPLOY,
  [FilterType.EXPIRED]: ProposalState.TASK_DISCARDED,
};

interface ActionsStore {
  lastActions: ProposalActionEntity[];
  setLastActions: (actions: ProposalActionEntity[]) => void;
  clearLastActions: () => void;
  currentFilter: FilterType;
  lastRevertedAction: {
    revertedAction: ProposalActionEntity;
    index: number;
  } | null;
  setCurrentFilter: (filter: FilterType) => void;
  revertProposalAction: (proposalId: string) => void;
  undoRevertProposal: () => void;
}

export const useActionsStore = create<ActionsStore>(set => ({
  currentFilter: FilterType.APPROVED,
  lastActions: [],
  setLastActions: actions => set({lastActions: actions}),
  clearLastActions: () => set({lastActions: []}),
  setCurrentFilter: filter => set({currentFilter: filter}),
  revertProposalAction: proposalId =>
    set(state => {
      const proposalActionToRevertIndex = state.lastActions.findIndex(
        lastAction => lastAction.uuid === proposalId,
      );

      const updatedLastActions = [
        ...state.lastActions.slice(0, proposalActionToRevertIndex),
        ...state.lastActions.slice(proposalActionToRevertIndex + 1),
      ];

      return {
        lastRevertedAction: {
          revertedAction: state.lastActions[proposalActionToRevertIndex],
          index: proposalActionToRevertIndex,
        },
        lastActions: updatedLastActions,
      };
    }),
  undoRevertProposal: () =>
    set(state => {
      if (!state.lastRevertedAction) {
        return state;
      }
      const updatedLastActions = [
        ...state.lastActions.slice(0, state.lastRevertedAction.index),
        state.lastRevertedAction.revertedAction,
        ...state.lastActions.slice(state.lastRevertedAction.index),
      ];
      return {lastActions: updatedLastActions, lastRevertedAction: null};
    }),
  lastRevertedAction: null,
}));
