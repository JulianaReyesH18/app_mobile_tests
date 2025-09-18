export enum ProposalState {
  TASK_PENDING_TO_REVIEW = 'TASK_PENDING_TO_REVIEW',
  TASK_PENDING_TO_APPLY_CHANGES = 'TASK_PENDING_TO_APPLY_CHANGES',
  TASK_PENDING_TO_DEPLOY = 'TASK_PENDING_TO_DEPLOY',
  TASK_DEPLOYED = 'TASK_DEPLOYED',
  TASK_APPROVED = 'TASK_APPROVED',
  TASK_DECLINED = 'TASK_DECLINED',
  TASK_DISCARDED = 'TASK_DISCARDED',
  TASK_IN_PROGRESS = 'TASK_IN_PROGRESS',
  TASK_IN_REVIEW = 'TASK_IN_REVIEW',
}

export enum ProposalMode {
  SINGLE_MULTIMEDIA_POST = 'SINGLE_MULTIMEDIA_POST',
  MULTIPLE_MULTIMEDIA_POST = 'MULTIPLE_MULTIMEDIA_POST',
  STORIES = 'STORIES',
  SINGLE_VIDEO_POST = 'SINGLE_VIDEO_POST',
  ARTICLE = 'ARTICLE',
  EXTERNAL = 'EXTERNAL',
}

export enum ProposalBoosters {
  ADS = 'Ads',
}

export type ProposalBoosterType = 'premium';

export interface Attachment {
  content: string;
  type: string;
}

export interface ResponsiblePerson {
  name: string;
  avatar: string;
  uuid: string;
}

export enum ProposalType {
  INFO = 'INFO',
  CHOICE = 'CHOICE',
  INPUT = 'INPUT',
}

export enum ProductPlatform {
  INSTAGRAM = 'INSTAGRAM',
  WEBSITE = 'WEBSITE',
  GMAIL = 'GMAIL',
  FACEBOOK = 'FACEBOOK',
}

export interface APIProposals {
  current_page: number;
  total_items: number;
  total_pages: number;
  page_size: number;
  has_next: boolean;
  has_previous: boolean;
  results: ProposalEntity[];
}

export interface ProposalEntity {
  uuid: string;
  task_state: ProposalState;
  responsible: ResponsiblePerson;
  name?: string;
  type: ProposalType;
  product_category: ProductCategory;
  mode: ProposalMode;
  platform: ProductPlatform;
  attachments: Attachment[];
  release_date: string;
  delivery_date: string;
  created_at: string;
  feedbacks: Feedback[] | null;
  product_name?: string;
  has_feedback?: boolean;
  is_premium?: boolean;
  product_enable_ai_agent?: boolean;
  due_date?: string;
}

export interface Feedback {
  uuid: string;
  created_at: Date;
  user_uuid: string;
  content: string;
  attachments: Attachment[];
}

export enum ProductCategory {
  SEO = 'SEO',
  WEB = 'WEB',
  RRSS = 'RRSS',
  GMB = 'GMB',
}

export type MediaType = 'img' | 'video' | 'pdf';

export type MediaUriType = {
  uri: string;
  type: MediaType;
};
