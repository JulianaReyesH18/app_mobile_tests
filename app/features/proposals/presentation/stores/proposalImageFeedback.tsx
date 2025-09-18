import {create} from 'zustand';

export enum EditActions {
  none = 'none',
  draw = 'draw',
  text = 'text',
  marker = 'marker',
  clear = 'clear',
}

export type CurrentEditAction = keyof typeof EditActions;

interface ProposalImageFeedbackStore {
  currentEditAction: CurrentEditAction;
  setCurrentEditAction: (editAction: CurrentEditAction) => void;
  textInputValue: string;
  setTextInputValue: (value: string) => void;
}

export const useProposalImageFeedbackStore = create<ProposalImageFeedbackStore>(
  (set, _get) => ({
    currentEditAction: EditActions.none,
    textInputValue: '',
    setCurrentEditAction: (editAction: keyof typeof EditActions) => {
      set({currentEditAction: editAction});
    },
    setTextInputValue: (value: string) => {
      set({textInputValue: value});
    },
  }),
);
