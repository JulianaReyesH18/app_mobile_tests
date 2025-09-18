import {ScoringSummaryEntity} from '@app/features/competitors/domain/entities/scoringSummary';

export default interface ApiScoringSummary {
  name: string;
  date_until_update: string;
  score: number;
  week_diff: number;
  hex_color: string;
  week_diff_type: 'increase' | 'decrease';
  week_values: ApiScoringSummaryWeek[];
}

interface ApiScoringSummaryWeek {
  week: string;
  value: number;
}

export class Convert {
  public static toEntity(value: ApiScoringSummary): ScoringSummaryEntity {
    return {
      dateUntilUpdate: value.date_until_update,
      name: value.name,
      hexColor: value.hex_color,
      score: value.score,
      weekDiff: value.week_diff,
      weekDiffType: value.week_diff_type,
      weekValues: value.week_values.map(weekValue => ({
        value: weekValue.value,
        week: weekValue.week,
      })),
    };
  }
}
