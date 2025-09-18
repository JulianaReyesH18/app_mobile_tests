import {create} from 'zustand';

interface HomeStore {
  isMenuVisible: boolean;
  isBottomMenuVisible: boolean;
  modalPosition: {
    top: number;
    left: number;
    width: number;
  };
  setIsMenuVisible: (isMenuVisible: boolean) => void;
  setBottomMenuVisible: (isBottomMenuVisible: boolean) => void;
  setModalPosition: (modalPosition: {
    top: number;
    left: number;
    width: number;
  }) => void;
}

export const useHomeStore = create<HomeStore>(set => ({
  isMenuVisible: false,
  isBottomMenuVisible: false,
  modalPosition: {
    top: 1,
    left: 1,
    width: 1,
  },
  setIsMenuVisible: isMenuVisible => set({isMenuVisible}),
  setBottomMenuVisible: isBottomMenuVisible => set({isBottomMenuVisible}),
  setModalPosition: modalPosition => set({modalPosition}),
}));
