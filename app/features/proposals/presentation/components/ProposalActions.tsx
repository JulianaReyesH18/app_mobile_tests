import {useProposalInteraction} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/ProposalInteractionContext';
import React from 'react';
import {View} from 'react-native';
import tw from 'styles';

import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import AssistantButton from './ProposalStrategyWrapper/AssitantButton/AssistantButton';
import {TEST_IDS} from '@app/common/constants/testIds';

export default function ProposalActions() {
  const {proposals} = useProposalsStore();
  const {interactionContext, topProposalIndex} = useProposalInteraction();
  const tertiaryAction = interactionContext?.tertiaryAction;
  const topProposal = proposals?.[topProposalIndex];

  if (!topProposal) return null;

  return (
    <View
      testID={TEST_IDS.PROPOSAL_ACTIONS_CONTAINER}
      style={[
        tw`flex-row justify-center items-center absolute bottom-6 w-full gap-2`,
      ]}>
      {tertiaryAction && (
        <AssistantButton
          onPress={() => tertiaryAction.action(topProposal)}
          style={tw`bg-white flex rounded-3xl w-15 border-lightGrayBorderColor m-0 h-12`}
        />
      )}
    </View>
  );
}
