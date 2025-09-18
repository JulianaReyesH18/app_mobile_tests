import {create} from 'zustand';

interface LoadingStoreState {
  text: string | undefined;
  isLoading: boolean;
}

interface LoadingStoreActions {
  setLoading: (isLoading: boolean, text: string | undefined) => void;
}

const loadingStoreInitialState: LoadingStoreState = {
  text: undefined,
  isLoading: false,
};

export const useLoadingStore = create<LoadingStoreState & LoadingStoreActions>(
  set => ({
    ...loadingStoreInitialState,
    setLoading(isLoading, text) {
      set(() => ({isLoading, text}));
    },
  }),
);
