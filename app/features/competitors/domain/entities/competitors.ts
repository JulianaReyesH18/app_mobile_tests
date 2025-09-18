import {Geo} from '../../data/models/apiCompetitors';

export type WeekDiffType = 'increase' | 'decrease';
export interface MarketingRankingType {
  class: 'SEO' | 'RRSS' | 'GMB' | 'WEB';
  value: string;
}

export interface GoogleValuesType {
  name: 'rating' | 'reviews';
  value: string;
}

export interface CompetitorRrssType {
  name: string;
  value: string[];
}

export interface CompetitorsDataType {
  name: string;
  value: string;
}

export type CompetitorStatusType =
  | 'completed'
  | 'processing'
  | 'no_competitors'
  | 'failed';

export interface CompetitorsEntity {
  universalId: string;
  status: CompetitorStatusType;
  business: {
    sortKey: string;
    calculatedAt: number;
    competitors: string[];
    geolocation: Geo;
    name: string;
    hexColor: string;
    isMain: boolean;
    numLoadingCompetitors?: number;
  };
  businessMetrics: {
    sortKey: string;
    calculatedAt: number;
    calculatedScore: string;
    week: number;
    year: number;
    weekDiff: string;
    weekDiffType: WeekDiffType;
    calculatorVersion: string;
    values: MarketingRankingType[];
    sourceValues: {
      rrssInput: CompetitorRrssType[];
      gmbInput: GoogleValuesType[];
      seoInput: CompetitorsDataType[];
      webInput: CompetitorsDataType[];
    };
  };
}

export interface AddCompetitorResponse {
  success: boolean;
}

export interface RemoveCompetitorResponse {
  success: boolean;
}
