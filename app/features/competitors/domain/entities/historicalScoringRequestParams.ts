export default interface HistoricalScoringRequestParams {
  accessToken: string;
  universalId: string;
  metric: ScoringMetricType;
}

export type ScoringMetricType = 'scoring' | 'evolution' | 'ratings';
