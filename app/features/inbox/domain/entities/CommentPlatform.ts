export enum CommentPlatformStatusEnum {
  READ = 'read',
  UNREAD = 'unread',
  ANSWERED = 'answered',
}
export type CommentPlatformStatusType =
  | CommentPlatformStatusEnum.READ
  | CommentPlatformStatusEnum.UNREAD
  | CommentPlatformStatusEnum.ANSWERED;

export interface CommentPlatform {
  comments: Comment;
}
export interface Comment {
  pagination: Pagination;
  comments: CommentPlatformEntity[];
}

export interface Pagination {
  total_comments: number;
  total_pages: number;
  current_page: number;
  page_size: number;
}

export interface CommentEntity {
  account_id: string;
  platform: string;
  account_platform_id: string;
  account_image: string;
  platform_comment_id: string;
  comment: string;
  comment_user_name: string;
  comment_user_id: string;
  ai_response_proposal: string[];
  client_reply: string;
  selected_message: string;
  status: CommentPlatformStatusType;
  response_status: string;
  rating: number;
  sentiment: string;
  intent: string;
  keywords: string[];
  created_at: string;
  published_at: string;
  updated_at: string;
}

export interface CommentPlatformEntity
  extends CommentEntity,
    CommentPlatformDatesString {}

export interface CommentPlatformDates {
  created_at: Date;
  updated_at: Date;
  published_at: Date;
}

export interface CommentPlatformDatesString {
  created_at: string;
  updated_at: string;
  published_at: string;
}
