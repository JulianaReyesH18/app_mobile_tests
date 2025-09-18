export enum PlatformNamesEnum {
  INSTAGRAM = 'INSTAGRAM',
  GOOGLE_MY_BUSINESS = 'GOOGLE_MY_BUSINESS',
  FACEBOOK = 'FACEBOOK',
}

export interface SummaryEntity {
  [PlatformNamesEnum.INSTAGRAM]: SocialSummary;
  [PlatformNamesEnum.GOOGLE_MY_BUSINESS]: SocialSummary;
  [PlatformNamesEnum.FACEBOOK]: SocialSummary;
}

export interface SocialSummary {
  counter_unread: number;
  counter_read: number;
  status: string;
}

export interface SummaryEntityResponse {
  data: SummaryEntity;
}
