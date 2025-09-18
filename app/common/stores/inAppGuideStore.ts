import {MMKVLoader} from 'react-native-mmkv-storage';
import {create} from 'zustand';

export const gestureSuggestionScreenKey = 'gestureSuggestionScreenShown';
const gestureTutorialSeenStepsKey = 'gestureTutorialSeenSteps';

export const storageInstance = new MMKVLoader().initialize();

export type ProposalTutorialGestures = 'left' | 'right' | 'top' | 'schedule';

//TODO: delete gestureTutorialSeenSteps
type InAppGuideState = {
  userHasSeenGestureSuggestion: boolean;
  gestureTutorialSeenSteps: {[K in ProposalTutorialGestures]?: boolean};
  currentGestureTutorialStep: ProposalTutorialGestures | null;
};

type InAppGuideActions = {
  dismissGestureSuggestionScreen: () => void;
  dismissGestureTutorialStep: (step: ProposalTutorialGestures) => void;
  setCurrentGestureTutorialStep: (step: ProposalTutorialGestures) => void;
};

const inAppGuideInitialState: InAppGuideState = {
  userHasSeenGestureSuggestion:
    storageInstance.getString(gestureSuggestionScreenKey) === 'true',
  gestureTutorialSeenSteps: storageInstance.getMap(
    gestureTutorialSeenStepsKey,
  ) ?? {
    down: false,
    left: false,
    right: false,
    schedule: false,
  },
  currentGestureTutorialStep: null,
};

export const useInAppGuideStore = create<InAppGuideState & InAppGuideActions>(
  set => ({
    ...inAppGuideInitialState,
    dismissGestureSuggestionScreen: () => {
      storageInstance.setString(gestureSuggestionScreenKey, 'true');
      set({userHasSeenGestureSuggestion: true});
    },
    dismissGestureTutorialStep: (step: ProposalTutorialGestures) => {
      set(state => {
        const newState = {
          currentGestureTutorialStep: null,
          gestureTutorialSeenSteps: {
            ...state.gestureTutorialSeenSteps,
            [step]: true,
          },
        };
        storageInstance.setMap(gestureTutorialSeenStepsKey, newState);

        return newState;
      });
    },
    setCurrentGestureTutorialStep: (step: ProposalTutorialGestures) => {
      set({currentGestureTutorialStep: step});
    },
  }),
);
