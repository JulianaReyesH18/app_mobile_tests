import {CompetitorsEntity} from '../../domain/entities/competitors';
import HistoricalScoringEntity from '../../domain/entities/historicalScoring';

export const DUMMY_HISTORICAL_SCORING: HistoricalScoringEntity = {
  dateUntilUpdate: '2024-09-18',
  type: 'scoring', // Use 'scoring' for the first type
  name: 'Quarterly Performance',
  hexColor: '#FF5733',
  history: [
    {
      week: '2024-W01',
      type: 'integer', // Use 'integer' for the second type
      value: '20',
      competitors: [
        {
          universalId: 'universal_id_2',
          name: 'Competitor A',
          hexColor: '#3498DB',
          value: '30',
        },
        {
          universalId: 'universal_id_3',
          name: 'Competitor B',
          hexColor: '#E74C3C',
          value: '70',
        },
      ],
    },
    {
      week: '2024-W02',
      type: 'integer',
      value: '80',
      competitors: [
        {
          universalId: 'universal_id_2',
          name: 'Competitor A',
          hexColor: '#3498DB',
          value: '90',
        },
        {
          universalId: 'universal_id_3',
          name: 'Competitor B',
          hexColor: '#E74C3C',
          value: '20',
        },
      ],
    },
    {
      week: '2024-W03',
      type: 'integer',
      value: '47',
      competitors: [
        {
          universalId: 'universal_id_2',
          name: 'Competitor A',
          hexColor: '#3498DB',
          value: '57',
        },
        {
          universalId: 'universal_id_3',
          name: 'Competitor B',
          hexColor: '#E74C3C',
          value: '70',
        },
      ],
    },
    {
      week: '2024-W04',
      type: 'integer',
      value: '65',
      competitors: [
        {
          universalId: 'universal_id_2',
          name: 'Competitor A',
          hexColor: '#3498DB',
          value: '90',
        },
        {
          universalId: 'universal_id_3',
          name: 'Competitor B',
          hexColor: '#E74C3C',
          value: '30',
        },
      ],
    },
  ],
};

export const DUMMY_COMPETITORS: CompetitorsEntity[] = [
  {
    universalId: 'universal_id_1',
    hexColor: '#31b0a1',
    geo: {
      lat: '39.47568220320071',
      long: '-0.376127293042345',
    },
    scoring: '78',
    name: 'Marta',
    type: 'integer',
    percentageDifference: '5',
    weekDiffType: 'increment',
  },
  {
    universalId: 'universal_id_2',
    hexColor: '#6E3FF3',
    geo: {
      lat: '39.465700417245145',
      long: '-0.3846535094108339',
    },
    scoring: '78',
    name: 'M: La Rival de Marta',
    type: 'integer',
    percentageDifference: '5',
    weekDiffType: 'increment',
  },
  {
    universalId: 'universal_id_3',
    hexColor: '#F580FF',
    geo: {
      lat: '39.55991219481209',
      long: '-0.3536355156041254',
    },
    scoring: '55',
    name: 'S: La Rival de Marta II',
    type: 'integer',
    percentageDifference: '0.5',
    weekDiffType: 'decrement',
  },
];
