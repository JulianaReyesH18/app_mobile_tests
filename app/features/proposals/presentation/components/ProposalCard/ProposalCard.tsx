import React from 'react';
import {View} from 'react-native';
import tw from 'styles';

import {
  ProposalEntity,
  ProposalMode,
} from '@app/features/proposals/domain/entities/Proposal';

import {usePlacementProposalContentContext} from '@app/features/proposals/presentation/hooks/usePlacementProposalContext';
import {TEST_IDS} from '@app/common/constants/testIds';
import {CARD_STACK_HEIGHT_PX} from './constants';
import ProposalActionButtons from './ProposalActionButtons';
import ProposalFooter from '../ProposalFooter/ProposalFooter';
import ProposalCardOverlay from './ProposalCardOverlay';
import ProposalCardVariant from './ProposalCardVariant';

export interface ProposalCardProps {
  onPress: () => void;
  proposal: ProposalEntity;
  disableInteraction?: boolean;
}

export type SupportedProposalModes =
  | ProposalMode.SINGLE_MULTIMEDIA_POST
  | ProposalMode.SINGLE_VIDEO_POST
  | ProposalMode.STORIES
  | ProposalMode.MULTIPLE_MULTIMEDIA_POST
  | ProposalMode.EXTERNAL;

function ProposalCard({
  onPress,
  proposal,
  disableInteraction = false,
}: Readonly<ProposalCardProps>) {
  const {onLayoutCard} = usePlacementProposalContentContext();

  const handlePress = () => {
    onPress();
  };

  const handleInteraction = (interactionHandler: () => void) => {
    if (disableInteraction) return;
    interactionHandler();
  };

  return (
    <View
      testID={TEST_IDS.PROPOSAL_CARD}
      style={tw`flex rounded-5 border-black/4 bg-white`}
      onLayout={onLayoutCard}>
      <View
        style={tw`flex rounded-t-5 h-${CARD_STACK_HEIGHT_PX}px overflow-hidden`}>
        <View style={tw`flex-1`}>
          <ProposalCardOverlay onPress={onPress}>
            <ProposalCardVariant
              onPress={() => handleInteraction(handlePress)}
              proposal={proposal}
            />
            <ProposalActionButtons edit proposal={proposal} />
          </ProposalCardOverlay>
        </View>
        <ProposalFooter />
      </View>
    </View>
  );
}

export default ProposalCard;
