import {create} from 'zustand';

export enum PreviewScreenModes {
  'edit',
  'readonly',
}

type ProposalPreviewStoreState = {
  previewScreenMode: PreviewScreenModes;
  textInputFocus: Boolean;
  textInputValue: string;
};

type ProposalPreviewStoreActions = {
  setPreviewScreenMode: (mode: PreviewScreenModes) => void;
  setTextInputFocus: (value: Boolean) => void;
  setTextInputValue: (value: string) => void;
};

const proposalPreviewStoreInitialState: ProposalPreviewStoreState = {
  previewScreenMode: PreviewScreenModes.edit,
  textInputFocus: false,
  textInputValue: '',
};

export const useProposalPreviewStore = create<
  ProposalPreviewStoreState & ProposalPreviewStoreActions
>((set, _get) => ({
  ...proposalPreviewStoreInitialState,
  setPreviewScreenMode: mode =>
    set(state => ({...state, previewScreenMode: mode})),
  setTextInputFocus: value => set({textInputFocus: value}),
  setTextInputValue: value => set(state => ({...state, textInputValue: value})),
}));
