export interface APISingleProposal {
  uuid: string;
  created_at: Date;
  release_date: Date;
  product_category: string;
  task_state: string;
  type: null;
  deliverable: APIAttachment;
  feedbacks: any[];
}

export interface APIAttachment {
  uuid: string;
  type: string;
  content: string;
  created_at: Date;
  object_id: string;
}

export interface APIFeedback {
  uuid: string;
  created_at: Date;
  user_uuid: string;
  content: string;
  attachments: APIAttachment[];
}

// Converts JSON strings to/from your types
export class Convert {
  public static toAPIProposal(json: string): APISingleProposal {
    return JSON.parse(json);
  }

  public static aPIProposalToJson(value: APISingleProposal): string {
    return JSON.stringify(value);
  }
}
