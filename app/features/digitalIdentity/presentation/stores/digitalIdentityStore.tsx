import {create} from 'zustand';
import {DigitalIdentityEntity} from '../../domain/entities/digitalIdentityEntity';

interface DigitalIdentityStore {
  digitalIdentity: DigitalIdentityEntity | null;
  setDigitalIdentity: (digitalIdentity: DigitalIdentityEntity | null) => void;
}

export const useDigitalIdentityStore = create<DigitalIdentityStore>(set => ({
  digitalIdentity: null,
  setDigitalIdentity: digitalIdentity => set({digitalIdentity}),
}));
