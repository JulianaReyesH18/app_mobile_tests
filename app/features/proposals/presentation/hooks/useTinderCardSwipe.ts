import {SwipeDirections} from './ProposalActions/types';
import {useProposalInteraction} from '../components/ProposalStrategyWrapper/ProposalInteractionContext';

export const useTinderCardSwipe = () => {
  const {tinderCardRef} = useProposalInteraction();
  const swipe = (direction: SwipeDirections) => {
    try {
      tinderCardRef?.current?.[direction]();
    } catch (e) {
      console.log('Error while swiping', e);
    }
  };

  return {
    swipeRight: () => swipe(SwipeDirections.Right),
    swipeLeft: () => swipe(SwipeDirections.Left),
    swipeTop: () => swipe(SwipeDirections.Top),
    swipeBack: () => swipe(SwipeDirections.Back),
  };
};
