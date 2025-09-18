import {WeekDiffType} from '@app/features/competitors/domain/entities/competitors';
import {
  MarketingRankingType,
  CompetitorStatusType,
} from '@app/features/competitors/domain/entities/competitors';

export interface ICompetitorsContextProvider {
  isEdit: boolean;
  setIsEdit: (edit: boolean) => void;
  addCompetitor: boolean;
  setAddCompetitor: (add: boolean) => void;
  resetEdit: () => void;
  competitorUrl: string;
  setCompetitorUrl: (url: string) => void;
  onPressAddCompetitor: () => void;
  onPressRemoveCompetitor: (competitorId: string) => void;
  competitorList: CompetitorType[];
  name?: string;
  weekDiffType?: WeekDiffType;
  weekDiff?: string;
  score?: string;
  values?: MarketingRankingType[];
  googleRating?: string;
  logoUrl?: string;
  loadingCompetitors: number;
  status?: CompetitorStatusType;
  handleRefresh: () => void;
  isRefetching: boolean;
  isAddingCompetitor: boolean;
}

export interface CompetitorType {
  name: string;
  weekDiffType: WeekDiffType;
  weekDiff: string;
  score: string;
  googleRating: string;
  competitorId: string;
  status: CompetitorStatusType;
}
