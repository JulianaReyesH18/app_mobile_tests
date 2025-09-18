import React from 'react';
import {View} from 'react-native';
import {useSafeAreaFrame} from 'react-native-safe-area-context';
import ProposalCard from '../../../proposals/presentation/components/ProposalCard/ProposalCard';
import {getSwipeCardStyles} from './helpers';
import {ProposalTutorialGestures} from '@app/common/stores/inAppGuideStore';
import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';
interface GestureTutorialSwipingCardProps {
  currentStepKey: ProposalTutorialGestures;
  currentProposal: ProposalEntity;
}

export default function GestureTutorialSwipingCard({
  currentStepKey,
  currentProposal,
}: GestureTutorialSwipingCardProps) {
  const {height} = useSafeAreaFrame();

  const cardStyles = getSwipeCardStyles(currentStepKey, height);

  return (
    <View style={cardStyles}>
      <ProposalCard
        onPress={() => {}}
        proposal={currentProposal}
        disableInteraction
      />
    </View>
  );
}
