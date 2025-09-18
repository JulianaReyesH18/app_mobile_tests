import {AppStorageKeys} from '@app/common/hooks/useAppStorage';
import {ProposalRightStep} from '../components/ProposalCardsInAppDemo/ProposalRightStep';

export type DemoStorageValue = {
  [userId: string]: boolean;
};

export type TourActionType = 'skip' | 'previous' | 'next';

export enum TourName {
  GALLERY = 'gallery',
  HOME = 'HOME',
  PROPOSALS = 'proposals',
}

export const TourNameStorageKeyMap: {[x in TourName]: AppStorageKeys} = {
  [TourName.GALLERY]: AppStorageKeys.HasSeenGalleryTour,
  [TourName.HOME]: AppStorageKeys.HasSeenHomeTour,
  [TourName.PROPOSALS]: AppStorageKeys.HasSeenProposalsTour,
};

export interface TourActionConfig {
  label: string;
  variant: 'primary' | 'secondary' | 'text';
}

export interface TourStepConfig {
  name: string;
  title: string;
  description: string;
  actions?: {[x in TourActionType]?: TourActionConfig};
  isInitialStep?: boolean;
  order: number;
  backdropEnabled?: boolean;
  content?: Element;
  onNext?: () => void;
  onPrev?: () => void;
  onDismiss?: () => void;
  tooltipOnly?: boolean;
  verticalOffset?: number;
  tooltipArrowEnabled?: boolean;
}

export const TOUR_STEPS = {
  WELCOME: 'welcome',
  FEATURES: 'features',
  LAST_STEP: 'last_step',
} as const;

export const TOUR_STEP_CONFIG: TourStepConfig[] = [
  {
    name: TOUR_STEPS.WELCOME,
    title: 'Primeros pasos',
    description:
      'Te guiamos en tus primeros pasos. Completa este tutorial para conocer mejor el funcionamiento general de la App de ORBIDI.',
    actions: {
      skip: {
        label: 'Omitir',
        variant: 'secondary',
      },
      previous: {
        label: 'Anterior',
        variant: 'secondary',
      },
      next: {
        label: 'Siguiente',
        variant: 'primary',
      },
    },
    order: 1,
  },
  {
    name: TOUR_STEPS.FEATURES,
    title: 'Features',
    description: 'Here you can find all the amazing features we offer.',
    actions: {
      skip: {
        label: 'Skip',
        variant: 'text',
      },
      previous: {
        label: 'Previous',
        variant: 'secondary',
      },
      next: {label: 'Next step', variant: 'primary'},
    },
    order: 2,
    backdropEnabled: false,
    content: ProposalRightStep,
  },
  {
    name: TOUR_STEPS.LAST_STEP,
    title: 'Last step',
    description: 'This is the last step of the tour.',
    actions: {
      skip: {
        label: 'Skip',
        variant: 'text',
      },
      previous: {
        label: 'Previous',
        variant: 'secondary',
      },
      next: {label: 'Finish', variant: 'primary'},
    },
    order: 3,
    backdropEnabled: false,
  },
];
