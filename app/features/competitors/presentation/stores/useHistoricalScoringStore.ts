import {DataType} from '@app/features/competitors/presentation/screens/progress/components/CompetitorsHistoricalScoringChat/types';
import {create} from 'zustand';

interface HistoricalScoringStoreState {
  metric: DataType;
}

const HistoricalScoringStoreInitialState: HistoricalScoringStoreState = {
  metric: 'scoring',
};

interface HistoricalScoringStoreActions {
  setMetric: (metric: DataType) => void;
}

export const useHistoricalScoringStore = create<
  HistoricalScoringStoreState & HistoricalScoringStoreActions
>(set => ({
  ...HistoricalScoringStoreInitialState,
  setMetric: (metric: DataType) => set(_ => ({metric})),
}));
