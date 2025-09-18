import {ProposalInteractionStrategyDefiner} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/ProposalInteractionStrategyDefiner';
import {
  ProposalInteractionContextValue,
  ProposalInteractionStrategy,
} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/types';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {
  createContext,
  createRef,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import {CardItemHandle} from 'rn-tinder-card';
import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';
import {useTinderCardSwipe} from '../../hooks/useTinderCardSwipe';

const tinderCardRef = createRef<CardItemHandle>();

const ProposalInteractionContext =
  createContext<ProposalInteractionContextValue>({
    interactionContext: null,
    setStrategyContext: () => {},
    topProposalIndex: 0,
    moveIndexForward: () => {},
    moveIndexBackward: () => {},
    tinderCardRef: tinderCardRef,
  });

interface ProposalInteractionProviderProps {
  children: ReactNode;
}

function ProposalInteractionProvider({
  children,
}: ProposalInteractionProviderProps) {
  const {proposals, skipProposal} = useProposalsStore();
  const [topProposalIndex, setTopProposalIndex] = useState(0);
  const {swipeBack} = useTinderCardSwipe();
  const [interactionStrategy, setInteractionStrategy] =
    useState<ProposalInteractionStrategy>({
      onSwipeLeft: null,
      onSwipeRight: null,
      onSwipeTop: null,
      onTouch: null,
      primaryAction: null,
      secondaryAction: null,
      tertiaryAction: null,
    });

  useEffect(() => {
    if (proposals && proposals.length > 0) {
      setTopProposalIndex(proposals.length - 1);
    }
  }, [proposals]);

  const moveIndexForward = () => {
    setTopProposalIndex(prev => Math.max(prev - 1, 0));
  };
  const moveIndexBackward = () =>
    setTopProposalIndex(prev =>
      Math.min(prev + 1, Number(proposals?.length) - 1),
    );

  const tutorialInteractionContext: ProposalInteractionStrategy = {
    ...interactionStrategy,
    onSwipeTop: (proposal: ProposalEntity) => {
      swipeBack();
      skipProposal(proposal?.uuid);
    },
    onSwipeLeft:
      interactionStrategy.onSwipeLeft === null
        ? null
        : (proposal: ProposalEntity) => {
            interactionStrategy.onSwipeLeft?.(proposal);
          },
    onSwipeRight:
      interactionStrategy.onSwipeRight === null
        ? null
        : (
            proposal: ProposalEntity,
            callback?: (proposal: ProposalEntity) => void,
          ) => {
            if (callback) {
              callback(proposal);
            } else {
              interactionStrategy.onSwipeRight?.(proposal);
            }
          },
  };

  const contextValue = {
    interactionContext: tutorialInteractionContext,
    setStrategyContext: setInteractionStrategy,
    topProposalIndex,
    moveIndexForward,
    moveIndexBackward,
    tinderCardRef: tinderCardRef,
  };

  return (
    <ProposalInteractionContext.Provider value={contextValue}>
      <ProposalInteractionStrategyDefiner />
      {children}
    </ProposalInteractionContext.Provider>
  );
}

const useProposalInteraction = () => {
  const proposalInteractionContext = useContext(ProposalInteractionContext);

  if (!proposalInteractionContext) {
    throw new Error(
      'useProposalInteraction must be used within a ProposalInteractionProvider',
    );
  }

  return proposalInteractionContext;
};

export {ProposalInteractionProvider, useProposalInteraction};
