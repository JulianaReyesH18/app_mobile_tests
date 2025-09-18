import React from 'react';
import {CompetitorsTabs} from '@app/features/competitors/presentation/screens/CompetitorsDetailScreen';
import ProgressDetails from '@app/features/competitors/presentation/screens/progress/ProgressDetails';
import CompetitorsMap from '@app/features/competitors/presentation/screens/map/CompetitorsMap';

type CompetitorsTabContentProps = {
  selectedTab: CompetitorsTabs;
};

const CompetitorsTabContent: React.FC<CompetitorsTabContentProps> = ({
  selectedTab,
}) => {
  return selectedTab === CompetitorsTabs.MAP ? (
    <CompetitorsMap />
  ) : (
    <ProgressDetails />
  );
};

export default CompetitorsTabContent;
