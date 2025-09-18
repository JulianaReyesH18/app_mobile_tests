import {UpdateState} from '@app/common/utils/AppVersionCheckerUtils';
import {create} from 'zustand';

interface AppVersionCheckerStoreState {
  skipped: boolean;
  updateState: UpdateState;
}

const AppVersionCheckerStoreInitialState: AppVersionCheckerStoreState = {
  skipped: false,
  updateState: UpdateState.NO_NEED_TO_UPDATE,
};

interface AppVersionCheckerStoreActions {
  setSkipped: (skipped: boolean) => void;
  setUpdateState: (updateState: UpdateState) => void;
}

export const useAppVersionCheckerStore = create<
  AppVersionCheckerStoreState & AppVersionCheckerStoreActions
>(set => ({
  ...AppVersionCheckerStoreInitialState,
  setSkipped: (skipped: boolean) => set(() => ({skipped})),
  setUpdateState: (updateState: UpdateState) => set(() => ({updateState})),
}));
