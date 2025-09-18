import {ProposalActionEntity} from '@app/features/actions/domain/entities/Action';

export interface APILastAction {
  current_page: number;
  total_items: number;
  total_pages: number;
  page_size: number;
  has_next: boolean;
  has_previous: boolean;
  results: ProposalActionEntity[];
}

export interface APILastActionItems {
  created_at: Date;
  uuid: string;
  type: null;
  task_state: string;
  platform: string | null;
  mode: string;
  attachments: Attachment[];
  release_date: string;
  due_date: string;
  feedback_limit: number;
  feedback_done: number;
}

export interface Attachment {
  uuid: string;
  type: string;
  content: string;
  created_at: Date;
  object_id: string;
}

// Converts JSON strings to/from your types
export class Convert {
  public static toAPILastAction(json: string): APILastAction[] {
    return JSON.parse(json);
  }

  public static aPILastActionToJson(value: APILastAction[]): string {
    return JSON.stringify(value);
  }
}
