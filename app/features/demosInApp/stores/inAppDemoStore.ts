import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {create} from 'zustand';

interface Position {
  x: number;
  y: number;
}

interface PositionWithPage extends Position {
  pageX: number;
  pageY: number;
}

interface PositionWithDimensions extends PositionWithPage {
  width: number;
  height: number;
}

const DEFAULT_POSITION_WITH_DIMENSIONS: PositionWithDimensions = {
  x: 0,
  y: 0,
  pageX: 0,
  pageY: 0,
  width: 0,
  height: 0,
};

type InAppDemoStoreState = {
  currentStep: string;
  backdropEnabled: boolean;
  copilotKey: number;
  menuBottomSheetModalRef: React.RefObject<BottomSheetModal> | null;
  tooltipArrowEnabled: boolean;
  slideBottomSheetCloseCallback: (() => void) | null;
  slideBottomSheetOpenCallback: (() => void) | null;
  editProposalButtonPosition: Position | null;
  galleryCategorySliderPosition: Position | null;
  verticalOffset: number | undefined;
  menuStepPosition: PositionWithDimensions;
  galleryMenuIconPosition: PositionWithDimensions;
  scheduleButtonPosition: PositionWithDimensions | null;
  scheduleWidgetPosition: PositionWithDimensions | null;
  proposalStepPosition: PositionWithDimensions | null;
  isHomeContentReady: boolean;
  areTourStepsReady: boolean;
  partnerBannerHeight: number;
  tabBarMenuMockVisible: boolean;
};

type InAppDemoStoreActions = {
  setBackdropEnabled: (enabled: boolean) => void;
  setMenuBottomSheetModalRef: (ref: React.RefObject<BottomSheetModal>) => void;
  setTooltipArrowEnabled: (enabled: boolean) => void;
  setSlideBottomSheetCloseCallback: (callback: (() => void) | null) => void;
  setSlideBottomSheetOpenCallback: (callback: (() => void) | null) => void;
  executeSlideBottomSheetClose: () => void;
  executeSlideBottomSheetOpen: () => void;
  setEditProposalButtonPosition: (position: Position) => void;
  setGalleryCategorySliderPosition: (position: Position) => void;
  setVerticalOffset: (offset: number | undefined) => void;
  setCopilotKey: (key: number) => void;
  setMenuStepPosition: (position: PositionWithDimensions) => void;
  setScheduleWidgetPosition: (position: PositionWithDimensions | null) => void;
  setGalleryMenuIconPosition: (position: PositionWithDimensions) => void;
  setCurrentStep: (step: string) => void;
  setScheduleButtonPosition: (position: PositionWithDimensions | null) => void;
  setProposalStepPosition: (position: PositionWithDimensions | null) => void;
  setHomeContentReady: (ready: boolean) => void;
  setTourStepsReady: (ready: boolean) => void;
  setPartnerBannerHeight: (height: number) => void;
  setTabBarMenuMockVisible: (visible: boolean) => void;
};

const inAppDemoStoreInitialState: InAppDemoStoreState = {
  currentStep: '',
  backdropEnabled: true,
  copilotKey: 0,
  menuBottomSheetModalRef: null,
  tooltipArrowEnabled: true,
  slideBottomSheetCloseCallback: null,
  slideBottomSheetOpenCallback: null,
  editProposalButtonPosition: null,
  galleryCategorySliderPosition: null,
  verticalOffset: undefined,
  menuStepPosition: DEFAULT_POSITION_WITH_DIMENSIONS,
  galleryMenuIconPosition: DEFAULT_POSITION_WITH_DIMENSIONS,
  scheduleButtonPosition: null,
  scheduleWidgetPosition: null,
  proposalStepPosition: null,
  isHomeContentReady: false,
  areTourStepsReady: false,
  partnerBannerHeight: 0,
  tabBarMenuMockVisible: false,
};

export const useInAppDemoStore = create<
  InAppDemoStoreState & InAppDemoStoreActions
>((set, get) => ({
  ...inAppDemoStoreInitialState,
  setBackdropEnabled: (enabled: boolean) =>
    set(state => ({...state, backdropEnabled: enabled})),
  setCopilotKey: (key: number) => set(state => ({...state, copilotKey: key})),
  setMenuBottomSheetModalRef: (ref: React.RefObject<BottomSheetModal>) =>
    set(state => ({...state, menuBottomSheetModalRef: ref})),
  setTooltipArrowEnabled: (enabled: boolean) =>
    set(state => ({...state, tooltipArrowEnabled: enabled})),
  setSlideBottomSheetCloseCallback: (callback: (() => void) | null) =>
    set(state => ({...state, slideBottomSheetCloseCallback: callback})),
  setSlideBottomSheetOpenCallback: (callback: (() => void) | null) =>
    set(state => ({...state, slideBottomSheetOpenCallback: callback})),
  executeSlideBottomSheetClose: () => {
    const {slideBottomSheetCloseCallback} = get();
    if (slideBottomSheetCloseCallback) {
      slideBottomSheetCloseCallback();
    }
  },
  executeSlideBottomSheetOpen: () => {
    const {slideBottomSheetOpenCallback} = get();
    if (slideBottomSheetOpenCallback) {
      slideBottomSheetOpenCallback();
    }
  },
  setEditProposalButtonPosition: (position: Position) =>
    set(state => ({...state, editProposalButtonPosition: position})),
  setGalleryCategorySliderPosition: (position: Position) =>
    set(state => ({...state, galleryCategorySliderPosition: position})),
  setVerticalOffset: (offset: number | undefined) =>
    set(state => ({...state, verticalOffset: offset})),
  setMenuStepPosition: (position: PositionWithDimensions) =>
    set(state => ({...state, menuStepPosition: position})),
  setGalleryMenuIconPosition: (position: PositionWithDimensions) =>
    set(state => ({...state, galleryMenuIconPosition: position})),
  setCurrentStep: (step: string) =>
    set(state => ({...state, currentStep: step})),
  setScheduleButtonPosition: (position: PositionWithDimensions | null) =>
    set(state => ({...state, scheduleButtonPosition: position})),
  setScheduleWidgetPosition: (position: PositionWithDimensions | null) =>
    set(state => ({...state, scheduleWidgetPosition: position})),
  setProposalStepPosition: (position: PositionWithDimensions | null) =>
    set(state => ({...state, proposalStepPosition: position})),
  setHomeContentReady: (ready: boolean) => set({isHomeContentReady: ready}),
  setTourStepsReady: (ready: boolean) => set({areTourStepsReady: ready}),
  setPartnerBannerHeight: (height: number) =>
    set(state => ({...state, partnerBannerHeight: height})),
  setTabBarMenuMockVisible: (visible: boolean) =>
    set(state => ({...state, tabBarMenuMockVisible: visible})),
}));
