import {View} from 'react-native';
import React from 'react';
import CompetitorInfoCard from '@app/common/components/competitors/CompetitorInfoCard/CompetitorInfoCard';
import GeoUtils from '@app/common/utils/GeoUtils';
import tw from 'styles';
import {ScoreHistory} from '@app/features/competitors/presentation/screens/map/CompetitorsMap';
import CompetitorInfoCardSkeleton from '@app/common/components/competitors/CompetitorInfoCard/CompetitorInfoCardSkeleton';
import {CompetitorsEntity} from '@app/features/competitors/domain/entities/competitors';
import {useHistoricalScoringStore} from '@app/features/competitors/presentation/stores/useHistoricalScoringStore';

interface CompetitorsListProps {
  competitors: CompetitorsEntity[] | null;
  customerUniversalId: string;
  customerHistoricalScoringValues: ScoreHistory[];
  historicalScoringValuesByCompetitor: Record<string, ScoreHistory[]>;
  isLoading?: boolean;
}

export default function CompetitorsList({
  competitors,
  customerUniversalId,
  customerHistoricalScoringValues,
  historicalScoringValuesByCompetitor,
  isLoading,
}: CompetitorsListProps) {
  const {metric} = useHistoricalScoringStore();

  const customerBusiness = competitors?.find(
    competitor => competitor.universalId === customerUniversalId,
  );

  const [customerBusinessLat, customerBusinessLon] = [
    Number(customerBusiness?.geo.lat),
    Number(customerBusiness?.geo.long),
  ];

  if (isLoading || !competitors) {
    return (
      <View style={tw`w-full px-6 flex gap-4`}>
        {Array.from(Array(3)).map(_item => (
          <CompetitorInfoCardSkeleton />
        ))}
      </View>
    );
  }

  const sortedCompetitors = competitors.sort(
    (a, b) => Number(b.scoring) - Number(a.scoring),
  );

  return (
    <View style={tw`flex gap-4 mt-4 w-full`}>
      {sortedCompetitors.map((competitor, i) => {
        const lat = Number(competitor.geo.lat);
        const lon = Number(competitor.geo.long);

        const distance = GeoUtils.getCoordinatesDistanceInKilometers([
          {lat, lon},
          {lat: customerBusinessLat, lon: customerBusinessLon},
        ]);

        let scoreHistory: ScoreHistory[];

        if (competitor.universalId === customerUniversalId) {
          scoreHistory = customerHistoricalScoringValues;
        } else {
          scoreHistory =
            historicalScoringValuesByCompetitor[competitor.universalId];
        }

        return (
          <CompetitorInfoCard
            key={`${i}-${competitor.universalId}`}
            competitorColor={competitor.hexColor}
            distance={distance}
            distanceUnits="Km"
            name={competitor.name}
            percentageChange={competitor.percentageDifference}
            score={competitor.scoring}
            scoreHistory={scoreHistory}
            weekDiffType={competitor.weekDiffType}
            metric={metric}
            isSameBusiness={competitor.universalId === customerUniversalId}
          />
        );
      })}
    </View>
  );
}
