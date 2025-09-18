export enum AssetType {
  WEB = 'web',
  SOCIAL_MEDIA = 'social_media',
  SEO = 'seo',
  GOOGLE_MY_BUSINESS = 'google_my_business',
}

export type SocialMediaAccount = 'instagram'; // For now only Instagram, can be extended later

export enum AssetStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  CONNECTED = 'connected',
  DISCONNECTED = 'disconnected',
}

interface DigitalAssetEntity {
  id: string;
  type: AssetType;
  name: string;
  image: string;
  status: AssetStatus;
}

interface DigitalAssetDetailEntity {
  id: string;
  type: AssetType;
  name: string;
  state: AssetStatus;
  sections: DigitalAssetSectionEntity[];
}

type DigitalAssetSectionEntity =
  | SummarySectionType
  | SummaryShortSectionType
  | DataListSectionType
  | FaqsSectionType
  | ActionsSectionType;

export enum DigitalAssetSectionType {
  SUMMARY = 'summary',
  SUMMARY_SHORT = 'summary_short',
  DATA_LIST = 'data_list',
  FAQS = 'faqs',
  ACTIONS = 'actions',
}

export enum SummaryDataStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  CONNECTED = 'connected',
  DISCONNECTED = 'disconnected',
}

export type DataListItemType =
  | {
      label: string;
      type: 'date';
      value: string;
    }
  | {
      label: string;
      type: 'boolean';
      value: boolean;
    }
  | {
      label: string;
      type: 'status';
      value: SummaryDataStatus;
    }
  | {
      label: string;
      type: 'text';
      value: string;
    };

export interface ActionType {
  text: string;
}

export type SummarySectionType = {
  section_type: DigitalAssetSectionType.SUMMARY;
  title: {
    main: string;
  };
  preview: {
    url: string;
    type: 'image';
    action?: {
      label: string;
      deeplink: string;
    };
  };
  data: DataListItemType[];
};

export type SummaryShortSectionType = {
  section_type: DigitalAssetSectionType.SUMMARY_SHORT;
  title: {
    main: string;
    sub?: string;
  };
  data: DataListItemType[];
};

export type FaqsSectionType = {
  section_type: DigitalAssetSectionType.FAQS;
  title: {
    main: string;
  };
  data: string[];
};

export type DataListSectionType = {
  section_type: DigitalAssetSectionType.DATA_LIST;
  title?: {
    main: string;
  };
  data: DataListItemType[];
};

export type ActionsSectionType = {
  section_type: DigitalAssetSectionType.ACTIONS;
  title: {
    main: string;
  };
  actions: ActionType[];
};

export type {DigitalAssetEntity, DigitalAssetDetailEntity};
