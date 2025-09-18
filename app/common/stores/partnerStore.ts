import {create} from 'zustand';

interface PartnerStore {
  partnerOverlayVisible: boolean;
  setPartnerOverlayVisible: (visible: boolean) => void;
}

export const usePartnerStore = create<PartnerStore>(set => ({
  partnerOverlayVisible: false,
  setPartnerOverlayVisible: (visible: boolean) =>
    set({partnerOverlayVisible: visible}),
}));
