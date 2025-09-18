import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';
import {create} from 'zustand';
import {ProposalsDeliverableUpdateParams} from '@app/features/proposals/domain/data_sources/proposalsDataSource';
import {ProposalConfigurationEntity} from '@app/features/proposals/domain/entities/ProposalConfigurationEntity';
import {ProposalFeedbackConversationEntity} from '@app/features/proposals/domain/entities/ProposalFeedbackConversation';
import {appStorage, AppStorageKeys} from '@app/common/hooks/useAppStorage';

export type ProposalUserAction = 'approve' | 'decline' | 'skip';

type ProposalStoreState = {
  proposals: ProposalEntity[] | null;
  paginatedProposals: ProposalEntity[] | null;
  tappedCardUuid: string | null;
  lastApprovedProposal: ProposalEntity | null;
  proposalsToApprove: string[] | [];
  conversationToClose: string | null;
  feedbackConversation: ProposalFeedbackConversationEntity | null;
  currentProposal: ProposalEntity | null;
  loading: boolean;
  editedProposalImage: string | null;
  selectedProposalImageUpload: string | null;
  pendingProposalsCount: number;
  pendingFeedbackCount: number;
  totalItems: number;
  feedbackMessagesCount: number;
};

type ProposalStoreActions = {
  setTotalItems: (num: number) => void;
  setProposals: (proposals: ProposalEntity[] | null) => void;
  setTappedProposalOnTop: () => void;
  setPaginatedProposals: (paginatedProposals: ProposalEntity[] | null) => void;
  setConversationToClose: (proposalId: string | null) => void;
  clearConversationToClose: () => void;
  setTappedCardUuid: (uuid: string | null) => void;
  setFeebackConversation: (
    conversation: ProposalFeedbackConversationEntity | null,
  ) => void;
  declineProposal: (proposalId: string) => void;
  approveProposal: (proposalId: string) => void;
  skipProposal: (proposalId: string) => void;
  updateProposalItem: (params: ProposalConfigurationEntity) => void;
  proposalsDeliverableUpdate: (
    params: ProposalsDeliverableUpdateParams,
  ) => void;
  setCurrentProposal: (proposal: ProposalEntity | null | undefined) => void;
  setEditedProposalImage: (image: string | null) => void;
  setSelectedProposalImageUpload: (image: string | null) => void;
  setLoading: (loading: boolean) => void;
  reset: () => void;
  setPendingProposalsCount: (count: number) => void;
  setPendingFeedbackCount: (count: number) => void;
  setLastApprovedProposal: (proposal: ProposalEntity) => void;
  clearProposalsToApprove: () => void;
  clearLastApprovedProposal: () => void;
  undoLastApprovedProposal: () => void;
  removePendingToApproveProposal: (proposalId: string) => void;
  setFeedbackMessagesCount: (count: number) => void;
};

const proposalStoreInitialState: ProposalStoreState = {
  proposals: null,
  paginatedProposals: [],
  tappedCardUuid: null,
  lastApprovedProposal: null,
  proposalsToApprove: [],
  conversationToClose: JSON.parse(
    appStorage.getString(AppStorageKeys.ConversationToClose) || 'null',
  ),
  feedbackConversation: null,
  currentProposal: null,
  loading: false,
  editedProposalImage: null,
  selectedProposalImageUpload: null,
  pendingProposalsCount: 0,
  pendingFeedbackCount: 0,
  totalItems: 0,
  feedbackMessagesCount: 0,
};

export const useProposalsStore = create<
  ProposalStoreState & ProposalStoreActions
>((set, get) => ({
  ...proposalStoreInitialState,
  setTotalItems: (num: number) => set(_ => ({totalItems: num})),
  setTappedCardUuid: (index: string | null) =>
    set(_ => ({tappedCardUuid: index})),
  setProposals: (proposals: ProposalEntity[] | null) =>
    set(_ => ({
      proposals: proposals,
      totalItems: proposals?.length || 0,
    })),
  setTappedProposalOnTop: () => {
    let tappedCardUuid = get().tappedCardUuid;
    let currentProposals = get().proposals;
    if (tappedCardUuid && currentProposals) {
      let updatedProposals = [...currentProposals];

      let tappedProposalIndex = updatedProposals.findIndex(
        proposal => proposal.uuid === tappedCardUuid,
      );
      if (tappedProposalIndex !== -1) {
        let selectedProposal = updatedProposals[tappedProposalIndex];
        updatedProposals.splice(tappedProposalIndex, 1);
        updatedProposals.push(selectedProposal);
      }
      set(_ => ({proposals: updatedProposals}));
    }
  },
  setPaginatedProposals: (paginatedProposals: ProposalEntity[] | null) => {
    const tappedCardUuid = get().tappedCardUuid;
    const isAProposalSelected = tappedCardUuid !== null;

    if (isAProposalSelected && paginatedProposals !== null) {
      const tappedProposalIndex = paginatedProposals.findIndex(
        proposal => proposal.uuid === tappedCardUuid,
      );

      const selectedIsLast = tappedProposalIndex === -1;

      if (selectedIsLast) {
        const selectedProposal = paginatedProposals[tappedProposalIndex];
        paginatedProposals.splice(tappedProposalIndex, 1);
        paginatedProposals.push(selectedProposal);
      }
    }
    set(_ => ({paginatedProposals: paginatedProposals}));
  },
  setFeebackConversation: (
    conversation: ProposalFeedbackConversationEntity | null,
  ) => set(_ => ({feedbackConversation: conversation})),
  declineProposal: async (proposalId: string) => {
    set(state => ({
      proposals: state?.proposals?.filter(p => p.uuid !== proposalId),
    }));
  },
  approveProposal: async (proposalId: string) => {
    set(state => ({
      proposals: state?.proposals?.filter(p => p.uuid !== proposalId),
    }));
  },
  skipProposal: async (proposalId: string) => {
    const proposalIndexToSkip = get().proposals!.findIndex(
      proposal => proposal.uuid === proposalId,
    );

    const proposalToSkip = get().proposals![proposalIndexToSkip];

    const nextProposalIndex =
      proposalIndexToSkip === 0
        ? get().proposals!.length - 1
        : proposalIndexToSkip - 1;
    const filteredProposals = get().proposals?.filter(
      proposal => proposal.uuid !== proposalId,
    ) as ProposalEntity[];

    set(() => ({
      proposals: [proposalToSkip, ...filteredProposals],
      tappedCardUuid: get().proposals![nextProposalIndex].uuid,
    }));
  },

  updateProposalItem: async (configResponse: ProposalConfigurationEntity) => {
    const proposalFromList = useProposalsStore
      .getState()
      .proposals?.find(proposal => proposal.uuid === configResponse.uuid);
    if (proposalFromList !== undefined) {
      proposalFromList.release_date = configResponse.release_date.toString();
      //TBD: After receeving successull response, we need to update the proposal on the app immediately?
      updateProposalItem(proposalFromList);
    }
  },
  setCurrentProposal: (proposal: ProposalEntity | null | undefined) =>
    set(state => ({...state, currentProposal: proposal})),
  setEditedProposalImage: (image: string | null) =>
    set(state => ({...state, editedProposalImage: image})),
  setSelectedProposalImageUpload: (image: string | null) =>
    set(state => ({...state, selectedProposalImageUpload: image})),
  setLoading: (loading: boolean) => set(_ => ({loading})),
  proposalsDeliverableUpdate: async (
    params: ProposalsDeliverableUpdateParams,
  ) => {
    set(_ => ({loading: true}));
    const proposalFromList = useProposalsStore
      .getState()
      .proposals?.find(proposal => proposal.uuid === params.proposalUuid);
    if (proposalFromList !== undefined) {
      updateProposalItem(proposalFromList);
    }
  },
  reset: () => set(_ => ({...proposalStoreInitialState})),
  setPendingProposalsCount: (count: number) =>
    set(state => ({...state, pendingProposalsCount: count})),
  setPendingFeedbackCount: (count: number) =>
    set(state => ({...state, pendingFeedbackCount: count})),
  setLastApprovedProposal: async (proposal: ProposalEntity) => {
    const {proposalsToApprove = []} = get();
    const isProposalInToApproveList = proposalsToApprove.includes(
      proposal.uuid,
    );
    const updatedProposalsToApprove = isProposalInToApproveList
      ? [...(get().proposalsToApprove || [])]
      : [proposal.uuid, ...(get().proposalsToApprove || [])];

    await updateProposalsToApprove(updatedProposalsToApprove);

    set(state => ({
      ...state,
      lastApprovedProposal: proposal,
    }));
  },
  removePendingToApproveProposal: async (proposalId: string) => {
    const {proposalsToApprove = []} = get();
    const updatedProposalsToApprove = proposalsToApprove.filter(
      id => id !== proposalId,
    );

    await updateProposalsToApprove(updatedProposalsToApprove);
  },
  clearLastApprovedProposal: () =>
    set(state => ({...state, lastApprovedProposal: null})),
  clearProposalsToApprove: async () => {
    await appStorage.removeItem(AppStorageKeys.ProposalsToApprove);
    set(state => ({...state, proposalsToApprove: []}));
  },
  undoLastApprovedProposal: () => {
    const {lastApprovedProposal, proposalsToApprove = []} = get();

    if (lastApprovedProposal !== null) {
      const updatedProposalsToApprove = proposalsToApprove.filter(
        id => id !== lastApprovedProposal.uuid,
      );
      updateProposalsToApprove(updatedProposalsToApprove);
      set(() => ({
        currentProposal: lastApprovedProposal,
        lastApprovedProposal: null,
      }));
    }
  },
  setFeedbackMessagesCount: (count: number) =>
    set(state => ({...state, feedbackMessagesCount: count})),
  setConversationToClose: (proposalId: string | null) => {
    appStorage.setItem(
      AppStorageKeys.ConversationToClose,
      JSON.stringify(proposalId),
    );
    set(state => ({...state, conversationToClose: proposalId}));
  },
  clearConversationToClose: () => {
    appStorage.removeItem(AppStorageKeys.ConversationToClose);
    set(state => ({...state, conversationToClose: null}));
  },
}));

function updateProposalItem(proposal: ProposalEntity) {
  const proposals = useProposalsStore.getState().proposals;
  if (proposals !== null) {
    const proposalIndex = proposals.findIndex(p => p.uuid === proposal.uuid);
    if (proposalIndex !== -1) {
      proposals[proposalIndex] = proposal;
      useProposalsStore.setState({proposals: proposals});
    }
  }
}

export async function updateProposalsToApprove(proposals: string[]) {
  appStorage.setItem(
    AppStorageKeys.ProposalsToApprove,
    JSON.stringify(proposals),
  );
  useProposalsStore.setState(() => ({proposalsToApprove: proposals}));
}
