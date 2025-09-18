export enum SenderTypes {
  client = 'client',
  backoffice = 'backoffice',
  agent = 'agent',
}

export type AttachmentContent =
  | {
      type: string;
      content: string;
    }
  | {
      type: 'json';
      content: unknown;
    };

export interface FeedbackAttached {
  uuid: string;
  user_uuid: string;
  attachments: AttachmentContent[];
  created_at: string;
}

export interface MessageAttachment {
  uuid: string;
  content: string;
  created_at: string;
  object_id: string;
  type: 'img' | 'video' | 'pdf' | 'office' | 'audio';
}

export interface ProposalFeedbackMessageEntity {
  created_at: string;
  uuid: string;
  message: string;
  type: string;
  sender: {
    type: keyof typeof SenderTypes;
    id: string;
  };
  feedback_attached?: FeedbackAttached;
  message_attachments: MessageAttachment[];
  deliverable_attached?: FeedbackAttached;
}
