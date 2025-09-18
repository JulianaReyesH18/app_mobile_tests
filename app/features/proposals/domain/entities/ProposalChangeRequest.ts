import {ProposalState} from './Proposal';

interface ChangeRequestAttachment {
  type: 'img' | 'text';
  content: string;
}
export interface ProposalChangeRequestEntity {
  uuid: string;
  task_state: keyof typeof ProposalState;
  attachments: ChangeRequestAttachment[];
}
