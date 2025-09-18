import {ProposalType} from '@app/features/proposals/domain/entities/Proposal';
import {useProposalInteraction} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/ProposalInteractionContext';
import {ChoiceProposalInteractionStrategy} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/strategies/interaction/ChoiceProposalInteractionStrategy';
import {InfoProposalInteractionStrategy} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/strategies/interaction/InfoProposalInteractionStrategy';
import {InputProposalInteractionStrategy} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/strategies/interaction/InputProposalInteractionStrategy';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {ReactElement} from 'react';

const ProposalInteractionStrategies: Record<ProposalType, ReactElement> = {
  CHOICE: <ChoiceProposalInteractionStrategy />,
  INFO: <InfoProposalInteractionStrategy />,
  INPUT: <InputProposalInteractionStrategy />,
};

function ProposalInteractionStrategyDefiner() {
  const {proposals} = useProposalsStore();
  const {topProposalIndex} = useProposalInteraction();

  const proposalType =
    proposals?.[topProposalIndex]?.type ?? ProposalType.CHOICE;

  return ProposalInteractionStrategies[proposalType];
}

export {ProposalInteractionStrategyDefiner};
