export interface ScoringSummaryEntity {
  name: string;
  dateUntilUpdate: string;
  score: number;
  weekDiff: number;
  hexColor: string;
  weekDiffType: 'increase' | 'decrease';
  weekValues: ScoringSummaryWeek[];
}

export interface ScoringSummaryWeek {
  week: string;
  value: number;
}
