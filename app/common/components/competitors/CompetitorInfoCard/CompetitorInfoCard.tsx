import React from 'react';
import {View} from 'react-native';
import tw from 'styles';
import CompetitorInfoCardLogo from './CompetitorInfoCardLogo';
import CompetitorInfoCardDetails from './CompetitorInfoCardDetails';
import CompetitorInfoCardScore from './CompetitorInfoCardScore';
import {ScoreHistory} from '@app/features/competitors/presentation/screens/map/CompetitorsMap';
import {WeekDiffType} from '@app/features/competitors/domain/entities/competitors';
import {DataType} from '@app/features/competitors/presentation/screens/progress/components/CompetitorsHistoricalScoringChat/types';
import {useTranslation} from 'react-i18next';

interface CompetitorInfoCardProps {
  name: string;
  competitorColor: string;
  distance: number;
  distanceUnits: string;
  score: string;
  percentageChange: string;
  scoreHistory: ScoreHistory[];
  weekDiffType: WeekDiffType;
  metric?: DataType;
  isSameBusiness?: boolean;
}

export default function CompetitorInfoCard({
  name,
  competitorColor,
  distance,
  distanceUnits,
  percentageChange,
  scoreHistory,
  weekDiffType,
  score,
  metric,
  isSameBusiness,
}: CompetitorInfoCardProps) {
  const {t} = useTranslation();
  const formattedDistance = distance !== 0 ? distance.toFixed(1) : '0';
  const distanceLabel = isSameBusiness
    ? `(${t('common.you')})`
    : `${formattedDistance} ${distanceUnits}`;

  return (
    <View
      style={tw`bg-white flex-row items-center px-3 py-4 rounded-lg shadow-md shadow-bgInteractive border border-tagNeutralBorder max-h-20`}>
      <CompetitorInfoCardLogo name={name} competitorColor={competitorColor} />
      <View style={tw`ml-2 mr-2 flex-1`}>
        <CompetitorInfoCardDetails name={name} distanceLabel={distanceLabel} />
      </View>
      <View style={tw`ml-auto flex-row items-center`}>
        <CompetitorInfoCardScore
          scoreHistory={scoreHistory}
          percentageChange={percentageChange}
          weekDiffType={weekDiffType}
          scoring={score}
          metric={metric}
        />
      </View>
    </View>
  );
}
