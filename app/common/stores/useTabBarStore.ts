import {create} from 'zustand';

export interface TabBarMeasurements {
  x: number;
  y: number;
  width: number;
  height: number;
  pageX: number;
  pageY: number;
}

interface TabBarState {
  tabBarMeasurements: TabBarMeasurements;
  isMenuFocused: boolean;
  isTabBarVisible: boolean;
}

interface TabBarActions {
  setTabBarMeasurements: (measurements: TabBarMeasurements) => void;
  setIsMenuFocused: (focused: boolean) => void;
  resetTabBarMeasurements: () => void;
  resetMenuFocus: () => void;
  reset: () => void;
  setIsTabBarVisible: (visible: boolean) => void;
}

interface TabBarStore extends TabBarState, TabBarActions {}

const initialTabBarMeasurements: TabBarMeasurements = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  pageX: 0,
  pageY: 0,
};

const initialState: TabBarState = {
  tabBarMeasurements: initialTabBarMeasurements,
  isMenuFocused: false,
  isTabBarVisible: false,
};

export const useTabBarStore = create<TabBarStore>(set => ({
  ...initialState,

  setTabBarMeasurements: (measurements: TabBarMeasurements) =>
    set({tabBarMeasurements: measurements}),

  setIsMenuFocused: (focused: boolean) => set({isMenuFocused: focused}),

  resetTabBarMeasurements: () =>
    set({tabBarMeasurements: initialTabBarMeasurements}),

  resetMenuFocus: () => set({isMenuFocused: false}),

  reset: () => set(initialState),

  setIsTabBarVisible: (visible: boolean) => set({isTabBarVisible: visible}),
}));
