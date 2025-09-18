import React, {useCallback} from 'react';
import {View} from 'react-native';
import {TinderCard} from 'rn-tinder-card';
import tw from 'styles';

import {
  screenHeight,
  widthWithPadding,
} from '@app/common/constants/deviceConstants.ts';
import {ProposalEntity} from '../../domain/entities/Proposal';

import {CARD_STACK_HEIGHT_PX} from './ProposalCard/constants';
import {useProposalInteraction} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/ProposalInteractionContext';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {useProposalActions} from '../hooks/ProposalActions/useProposalActions';

import ProposalCard from '@app/features/proposals/presentation/components/ProposalCard/ProposalCard';
import ProposalsCardStackOverlay from './ProposalsCardStackOverlay';
import {TEST_IDS} from '@app/common/constants/testIds';

interface ProposalsCardStackProps {
  proposals: ProposalEntity[];
}

const outputRotationRange = [10, 0, -10];
const opacityRange = [0, screenHeight * 0.4];

const ProposalsCardStack = ({proposals}: ProposalsCardStackProps) => {
  const {interactionContext, tinderCardRef} = useProposalInteraction();
  const {trackEvent} = useEventTrack();

  const proposalsCount = proposals.length;

  const {handleOnSwipeRight} = useProposalActions();

  const handleSwipeRight = useCallback(
    (proposal: ProposalEntity) => {
      trackEvent('proposals.approvalSwipe');
      interactionContext?.onSwipeRight?.(proposal, handleOnSwipeRight);
    },
    [handleOnSwipeRight, interactionContext, trackEvent],
  );

  const handleSwipeLeft = useCallback(
    (proposal: ProposalEntity) => {
      trackEvent('proposals.requestChangesSwipe');
      interactionContext?.onSwipeLeft?.(proposal);
    },
    [interactionContext, trackEvent],
  );

  const handleTopSwipe = useCallback(
    (proposal: ProposalEntity) => {
      trackEvent('proposals.skipSwipe');
      interactionContext?.onSwipeTop?.(proposal);
    },
    [interactionContext, trackEvent],
  );

  const handleProposalCardPress = useCallback(
    (proposal: ProposalEntity) => {
      trackEvent('proposals.previewProposalClicked');
      interactionContext?.onTouch?.(proposal);
    },
    [interactionContext, trackEvent],
  );

  const overlayRight = useCallback(
    () => <ProposalsCardStackOverlay gesture="right" />,
    [],
  );

  const overlayLeft = useCallback(
    () => <ProposalsCardStackOverlay gesture="left" />,
    [],
  );

  const overlayTop = useCallback(
    () => <ProposalsCardStackOverlay gesture="top" />,
    [],
  );

  const renderCards = useCallback(() => {
    return proposals.map(proposal => {
      return (
        <View
          style={[tw`justify-start items-center mt-2 absolute inset-0`]}
          pointerEvents="box-none"
          key={proposal.uuid}>
          <TinderCard
            ref={tinderCardRef}
            outputRotationRange={outputRotationRange}
            cardWidth={widthWithPadding}
            OverlayLabelRight={overlayRight}
            OverlayLabelLeft={overlayLeft}
            OverlayLabelTop={overlayTop}
            disableTopSwipe={false}
            disableLeftSwipe={!interactionContext?.onSwipeLeft}
            disableRightSwipe={!interactionContext?.onSwipeRight}
            disableBottomSwipe={true}
            onSwipedRight={() => handleSwipeRight(proposal)}
            onSwipedLeft={() => handleSwipeLeft(proposal)}
            onSwipedTop={() => handleTopSwipe(proposal)}
            inputOverlayLabelBottomOpacityRange={opacityRange}>
            <ProposalCard
              onPress={() => handleProposalCardPress(proposal)}
              proposal={proposal}
            />
          </TinderCard>
        </View>
      );
    });
  }, [
    handleProposalCardPress,
    handleSwipeLeft,
    handleSwipeRight,
    handleTopSwipe,
    interactionContext?.onSwipeLeft,
    interactionContext?.onSwipeRight,
    overlayLeft,
    overlayRight,
    overlayTop,
    proposals,
    tinderCardRef,
  ]);

  return (
    <View
      testID={TEST_IDS.PROPOSALS_CARD_STACK}
      style={tw`h-[${CARD_STACK_HEIGHT_PX}px] mt-2.5 items-center z-99`}>
      {proposalsCount > 2 && (
        <View
          style={tw`bg-unselectedDot border-2 border-black/4 rounded-2 w-9/12 h-9/12 absolute -top-2.5`}
        />
      )}
      {proposalsCount > 1 && (
        <View
          style={tw`bg-textSoft border-2 border-black/4 rounded-2 w-10/12 h-9/12 absolute -top-0.5`}
        />
      )}
      {renderCards()}
    </View>
  );
};

export default ProposalsCardStack;
