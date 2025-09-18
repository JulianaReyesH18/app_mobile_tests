import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';
import {Dispatch, ReactNode, SetStateAction} from 'react';
import {CardItemHandle} from 'rn-tinder-card';
import {LayoutChangeEvent} from 'react-native';

export interface ProposalStackContentStrategy {
  cardContent: ReactNode;
  cardOverlay: ReactNode;
  cardFooter: ReactNode;
}

export interface ProposalScreenContentStrategy {
  title: string | null;
  titleComponent: ReactNode | null;
  content: ReactNode;
  primaryAction: ProposalActionConfig | null;
  secondaryAction: ProposalActionConfig | null;
  tertiaryAction: ProposalActionConfig | null;
  footer: ReactNode;
  showUpdatePublicationTime: boolean | null;
}

export interface ProposalScreenContentContextValue {
  contentContext: ProposalScreenContentStrategy | null;
  setScreenContentContext: Dispatch<
    SetStateAction<ProposalScreenContentStrategy>
  >;
}

export interface IPlacementProposalsContextProvider {
  isDemo: boolean;
  setDemo: (isDemo: boolean) => void;
  xApproveIcon: number;
  yApproveIcon: number;
  onLayoutApproveIcon: (event: LayoutChangeEvent) => void;
  xRejectIcon: number;
  yRejectIcon: number;
  onLayoutRejectIcon: (event: LayoutChangeEvent) => void;
  xEditIcon: number;
  yEditIcon: number;
  onLayoutEditIcon: (event: LayoutChangeEvent) => void;
  xSwipUpIcon: number;
  ySwipUpIcon: number;
  onLayoutSwipUpIcon: (event: LayoutChangeEvent) => void;
  xCalendar: number;
  yCalendar: number;
  onLayoutCalendar: (_event: LayoutChangeEvent) => void;
  xCarouselCount: number;
  yCarouselCount: number;
  onLayoutCarouselCount: (_event: LayoutChangeEvent) => void;
  yCard: number;
  heightCard: number;
  onLayoutCard: (_event: LayoutChangeEvent) => void;
}

interface ProposalInteractionStrategy {
  onSwipeLeft: ((proposal: ProposalEntity) => void) | null;
  onSwipeRight:
    | ((
        proposal: ProposalEntity,
        callback?: (proposal: ProposalEntity) => void,
      ) => void)
    | null;
  onSwipeTop: ((proposal: ProposalEntity) => void) | null;
  onTouch: ((proposal: ProposalEntity) => void) | null;
  primaryAction: ProposalActionConfig | null;
  secondaryAction: ProposalActionConfig | null;
  tertiaryAction: ProposalActionConfig | null;
}

interface ProposalInteractionContextValue {
  interactionContext: ProposalInteractionStrategy | null;
  setStrategyContext: (strategy: ProposalInteractionStrategy) => void;
  topProposalIndex: number;
  moveIndexForward: () => void;
  moveIndexBackward: () => void;
  tinderCardRef: React.RefObject<CardItemHandle> | null;
}

export interface ProposalActionConfig {
  icon: string;
  action: (proposal: ProposalEntity) => void;
  label?: string;
}

export type {ProposalInteractionStrategy, ProposalInteractionContextValue};
