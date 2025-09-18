import {
  Attachment,
  ProductPlatform,
  ProposalMode,
  ProposalType,
} from '@app/features/proposals/domain/entities/Proposal';

export interface ProposalActionEntity {
  created_at: Date;
  uuid: string;
  type: ProposalType;
  task_state: string;
  platform: ProductPlatform;
  mode: ProposalMode;
  attachments: Attachment[];
  is_premium: boolean;
  name: string;
  release_date: string;
  due_date: string;
  feedback_limit: number;
  feedback_done: number;
}
