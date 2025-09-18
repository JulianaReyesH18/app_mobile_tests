import {ProductPlatform, ProposalState} from '../../domain/entities/Proposal';

type AttachmentType =
  | 'img'
  | 'text'
  | 'video'
  | 'pdf'
  | 'image_list'
  | 'external_url'
  | 'info';
interface ScheduleAttachment {
  type: AttachmentType;
  content: string;
  uuid: string;
}

export interface ProposalSchedule {
  uuid: string;
  name: string;
  platform: ProductPlatform;
  release_date: string;
  is_premium?: boolean;
  state:
    | ProposalState.TASK_PENDING_TO_REVIEW
    | ProposalState.TASK_PENDING_TO_APPLY_CHANGES
    | ProposalState.TASK_APPROVED
    | ProposalState.TASK_PENDING_TO_DEPLOY
    | ProposalState.TASK_DEPLOYED;
  attachments: ScheduleAttachment[];
}
