import {ProposalState} from '../../domain/entities/Proposal';

export interface ApiProposalStatusUpdate {
  uuid: string;
  state: ProposalState;
  updated_at: Date;
}
