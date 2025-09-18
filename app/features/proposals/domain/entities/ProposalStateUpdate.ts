import {ProposalState} from './Proposal';

export interface ProposalStateUpdateEntity {
  id: string;
  state: keyof typeof ProposalState;
  updatedAt: Date;
}
