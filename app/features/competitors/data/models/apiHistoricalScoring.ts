import HistoricalScoringEntity from '../../domain/entities/historicalScoring';

export default interface ApiHistoricalScoring {
  date_until_update: string;
  type: 'scoring' | 'evolution' | 'ratings';
  name: string;
  hex_color: string;
  history: ApiHistory[];
}

export interface ApiHistory {
  week: string;
  type: 'percentage' | 'integer';
  value: string;
  competitors: ApiCompetitor[];
}

export interface ApiCompetitor {
  universal_id: string;
  name: string;
  hex_color: string;
  value: string;
}

// Converts JSON strings to/from your types
export class Convert {
  public static toApiHistoricalScoring(json: string): ApiHistoricalScoring {
    return JSON.parse(json);
  }

  public static apiHistoricalScoringToJson(
    value: ApiHistoricalScoring,
  ): string {
    return JSON.stringify(value);
  }

  public static toEntity(value: ApiHistoricalScoring): HistoricalScoringEntity {
    return {
      dateUntilUpdate: value.date_until_update,
      type: value.type,
      name: value.name,
      hexColor: value.hex_color,
      history: value.history.map(history => ({
        week: history.week,
        type: history.type,
        value: history.value,
        competitors: history.competitors.map(competitor => ({
          universalId: competitor.universal_id,
          name: competitor.name,
          hexColor: competitor.hex_color,
          value: competitor.value,
        })),
      })),
    };
  }
}
