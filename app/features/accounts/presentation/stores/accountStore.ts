import {create} from 'zustand';
import {AccountEntity} from '../../domain/entities/Account';
import {SupportAgentEntity} from '@app/features/tracking/domain/entities/projectAgent';

interface AccountStore {
  selectedAccountUuid: string | null;
  selectedAccount: AccountEntity | null;
  setSelectedAccountUuid: (uuid: string | null) => void;
  setSelectedAccount: (account: AccountEntity | null) => void;
  selectedAccountLogo: string | null;
  setSelectedAcountLogo: (logo: string) => void;
  loadSelectedAccountLogo: true | false;
  setLoadSelectedAccountLogo: (value: boolean) => void;
  clearSelectAccountLogo: () => void;
  supportAgent: SupportAgentEntity | null;
  setSupportAgent: (supportAgent: SupportAgentEntity | null) => void;
}

export const useAccountStore = create<AccountStore>(set => ({
  selectedAccountUuid: null,
  selectedAccount: null,
  selectedAccountLogo: null,
  loadSelectedAccountLogo: false,
  supportAgent: null,
  setSelectedAccountUuid: uuid => set({selectedAccountUuid: uuid}),
  setSelectedAccount: account => set({selectedAccount: account}),
  setSelectedAcountLogo: logo => set({selectedAccountLogo: logo}),
  clearSelectAccountLogo: () => set({selectedAccountLogo: null}),
  setLoadSelectedAccountLogo: value => set({loadSelectedAccountLogo: value}),
  setSupportAgent: supportAgent => set({supportAgent}),
}));
