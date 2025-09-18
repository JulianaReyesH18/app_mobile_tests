import React, {useCallback} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import tw from 'styles';

import {CompetitorsTabs} from '../CompetitorsDetailScreen';

import OrbidiText from '@app/common/components/OrbidiText';
import {TouchableButton} from '@app/common/components/buttons/TouchableButton';

interface CompetitorFiltersProps {
  selectedTab: CompetitorsTabs;
  setSelectedTab: (tab: CompetitorsTabs) => void;
}

const CompetitorFilters = ({
  selectedTab,
  setSelectedTab,
}: CompetitorFiltersProps) => {
  const {t} = useTranslation();

  const isScoring = selectedTab === CompetitorsTabs.SCORING;

  const onPressScoring = useCallback(() => {
    setSelectedTab(CompetitorsTabs.SCORING);
  }, [setSelectedTab]);

  const onPressRating = useCallback(() => {
    setSelectedTab(CompetitorsTabs.RATING);
  }, [setSelectedTab]);

  return (
    <View
      style={tw`flex-row justify-around bg-white p-1 rounded-lg shadow-md mb-8`}>
      <TouchableButton
        style={tw`flex-1 p-2 ${
          isScoring ? '' : 'bg-black'
        } items-center rounded-lg`}
        onPress={onPressRating}>
        <OrbidiText
          text={t('competitors.scoringType.scoring')}
          style={tw`font-geistSemiBold text-${
            isScoring ? 'textSoft' : 'white'
          }`}
        />
      </TouchableButton>
      <TouchableButton
        style={tw`flex-1 p-2 ${
          !isScoring ? '' : 'bg-black'
        } items-center rounded-lg`}
        onPress={onPressScoring}>
        <OrbidiText
          text={t('competitors.scoringType.ratings')}
          style={tw`font-geistSemiBold text-${
            !isScoring ? 'textSoft' : 'white'
          }`}
        />
      </TouchableButton>
    </View>
  );
};

export default CompetitorFilters;
