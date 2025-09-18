import {CompetitorsTabs} from '@app/features/competitors/presentation/screens/CompetitorsDetailScreen';
import CompetitorFilters from '@app/features/competitors/presentation/screens/components/CompetitorFilters';
import EditCompetitorsButton from '@app/features/competitors/presentation/screens/map/components/EditCompetitorsButton';
import {View} from 'react-native';
import tw from 'styles';

interface CompetitorsBottomNavigationProps {
  selectedTab: CompetitorsTabs;
}

export default function CompetitorsBottomNavigation({
  selectedTab,
}: CompetitorsBottomNavigationProps) {
  const enableFilters = selectedTab === CompetitorsTabs.PROGRESS;

  return (
    <View
      style={tw`absolute bottom-6 w-full flex-row items-center justify-center gap-2`}>
      <EditCompetitorsButton />
      {enableFilters && <CompetitorFilters />}
    </View>
  );
}
