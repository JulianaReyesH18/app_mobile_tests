export default interface HistoricalScoringEntity {
  dateUntilUpdate: string;
  type: 'scoring' | 'evolution' | 'ratings';
  name: string;
  hexColor: string;
  history: History[];
}

export interface History {
  week: string;
  type: 'percentage' | 'integer';
  value: string;
  competitors: Competitor[];
}

export interface Competitor {
  universalId: string;
  name: string;
  hexColor: string;
  value: string;
}
