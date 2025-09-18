import {
  CompetitorsEntity,
  CompetitorStatusType,
  WeekDiffType,
  CompetitorRrssType,
  GoogleValuesType,
  CompetitorsDataType,
  MarketingRankingType,
} from '@app/features/competitors/domain/entities/competitors';

export interface Geo {
  lat: string;
  long: string;
}

export interface ApiCompetitors {
  universal_id: string;
  status: CompetitorStatusType;
  business: {
    sort_key: string;
    calculated_at: number;
    competitors: string[];
    geolocation: Geo;
    name: string;
    hex_color: string;
    is_main: boolean;
    num_loading_competitors?: number;
  };
  business_metrics: {
    sort_key: string;
    calculated_at: number;
    calculated_score: string;
    week: number;
    year: number;
    week_diff: string;
    week_diff_type: WeekDiffType;
    calculator_version: string;
    values: MarketingRankingType[];
    source_values: {
      rrss_input: CompetitorRrssType[];
      gmb_input: GoogleValuesType[];
      seo_input: CompetitorsDataType[];
      web_input: CompetitorsDataType[];
    };
  };
}

const ParseApiCompetitorsToCompetitorsEntity = (
  competitor: ApiCompetitors,
): CompetitorsEntity => {
  const {
    sort_key,
    calculated_at,
    competitors,
    geolocation,
    name,
    hex_color,
    is_main,
    num_loading_competitors,
  } = competitor?.business || {};
  const {
    calculated_score,
    week,
    year,
    week_diff,
    week_diff_type,
    calculator_version,
    values,
    source_values,
  } = competitor?.business_metrics || {};
  const {rrss_input, gmb_input, seo_input, web_input} = source_values || {};
  return {
    universalId: competitor.universal_id,
    status: competitor.status,
    business: {
      sortKey: sort_key,
      calculatedAt: calculated_at,
      competitors: competitors,
      geolocation: geolocation,
      name: name,
      hexColor: hex_color,
      isMain: is_main,
      numLoadingCompetitors: num_loading_competitors,
    },
    businessMetrics: {
      sortKey: competitor?.business_metrics?.sort_key,
      calculatedAt: competitor?.business_metrics?.calculated_at,
      calculatedScore: calculated_score,
      week,
      year,
      weekDiff: week_diff,
      weekDiffType: week_diff_type,
      calculatorVersion: calculator_version,
      values,
      sourceValues: {
        rrssInput: rrss_input,
        gmbInput: gmb_input,
        seoInput: seo_input,
        webInput: web_input,
      },
    },
  };
};

export class Convert {
  public static toApiCompetitors(json: string): CompetitorsEntity[] {
    return JSON.parse(json);
  }

  public static apiCompetitorsToJson(value: CompetitorsEntity[]): string {
    return JSON.stringify(value);
  }

  public static toEntity(competitor: ApiCompetitors): CompetitorsEntity {
    return ParseApiCompetitorsToCompetitorsEntity(competitor);
  }

  public static toEntityMap(value: ApiCompetitors[]): CompetitorsEntity[] {
    return value.map(competitor =>
      ParseApiCompetitorsToCompetitorsEntity(competitor),
    );
  }
}

export interface ApiAddCompetitorSubmitRequest {
  universal_id: string;
  competitors: string;
}

export interface ApiAddCompetitorResponse {
  success: boolean;
}

export interface ApiRemoveCompetitorRequest {
  universal_id: string;
  competitors: string[];
}

export interface ApiRemoveCompetitorResponse {
  success: boolean;
}
