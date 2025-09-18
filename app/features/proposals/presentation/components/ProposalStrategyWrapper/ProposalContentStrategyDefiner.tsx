import {
  ProposalMode,
  ProposalType,
} from '@app/features/proposals/domain/entities/Proposal';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {ReactElement} from 'react';

type ProposalStrategyName =
  | `${ProposalType}-${ProposalMode}`
  | `${ProposalMode}`;

export type ProposalsContentStrategiesMap = Partial<
  Record<ProposalStrategyName, ReactElement>
>;

interface ProposalContentStrategyDefinerProps {
  strategies: ProposalsContentStrategiesMap;
}

function ProposalContentStrategyDefiner({
  strategies,
}: ProposalContentStrategyDefinerProps) {
  const {currentProposal} = useProposalsStore();

  const type = currentProposal?.type!;
  const mode = currentProposal?.mode!;

  return (
    strategies[`${type}-${mode}`] ??
    strategies[mode] ??
    strategies[ProposalMode.SINGLE_MULTIMEDIA_POST] ??
    null
  );
}

export {ProposalContentStrategyDefiner};
