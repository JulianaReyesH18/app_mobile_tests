import {BriefSection} from '../../domain/entities/brief';

export interface GetBriefRequestParams {
  accountUuid: string;
  accessToken: string;
}

export interface ApiBriefResponse {
  version: number;
  sections: BriefSection[];
  is_first_time: boolean;
}

type BriefFileValue = {
  extension: string;
  url: string;
  name: string;
  size: number;
};

type BriefAudioValue = {
  name: string;
  extension: string;
  path: string;
};

export interface BriefFieldValue {
  id: string;
  value:
    | string
    | BriefFileValue[]
    | BriefAudioValue[]
    | Array<{
        id: string;
        value: string | boolean;
      }>;
}

export interface SaveBriefProgressRequest {
  accountUuid: string;
  sectionId: string;
  formId: string;
  fields: BriefFieldValue[];
  accessToken: string;
}

export interface SaveBriefProgressResponse {
  success: boolean;
  message?: string;
}

export interface GetBriefProgressRequestParams {
  accountUuid: string;
  accessToken: string;
  type: 'section' | 'unit';
}

export interface BriefProgressResponse {
  progress: number;
}

export interface GetBriefAddressSuggestionsRequestParams {
  accessToken: string;
  input: string;
  language: string;
  country?: string;
}

export interface GetBriefCountriesSuggestionsRequestParams {
  accessToken: string;
  input: string;
  language: string;
}

export interface GetBriefAddressSuggestionsResponse {
  predictions: string[];
}

export interface GetBriefCountriesSuggestionsResponse {
  code: string;
  name: string;
  alpha3: string;
  numeric: string;
  ioc_code: string;
}
