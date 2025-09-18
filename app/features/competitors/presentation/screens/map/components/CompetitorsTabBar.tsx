import {View} from 'react-native';
import React from 'react';
import tw from 'styles';
import TabButton from './TabButton';
import {CompetitorsTabs} from '../../CompetitorsDetailScreen';
import {useTranslation} from 'react-i18next';

interface MapTabBarProps {
  selectedTab: CompetitorsTabs;
  handleOnPress: (tab: CompetitorsTabs) => void;
}

const CompetitorsTabBar = ({selectedTab, handleOnPress}: MapTabBarProps) => {
  const {t} = useTranslation();

  return (
    <View style={tw`flex-row items-center`}>
      <View style={tw`flex-1`}>
        <TabButton
          text={t('competitors.navigation.progress')}
          isSelected={selectedTab === CompetitorsTabs.PROGRESS}
          onPress={() => handleOnPress(CompetitorsTabs.PROGRESS)}
          fullWidth={true}
          left
        />
      </View>
      <View style={tw`flex-1`}>
        <TabButton
          text={t('competitors.navigation.competitorsMap')}
          isSelected={selectedTab === CompetitorsTabs.MAP}
          onPress={() => handleOnPress(CompetitorsTabs.MAP)}
          fullWidth={true}
        />
      </View>
    </View>
  );
};

export default CompetitorsTabBar;
