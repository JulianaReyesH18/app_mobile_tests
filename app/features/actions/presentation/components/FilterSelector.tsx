import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import tw from 'styles';
import {useTranslation} from 'react-i18next';
import {FlatList} from 'react-native-gesture-handler';

import {FilterType, useActionsStore} from '../stores/actionsStore';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import OrbidiText from '@app/common/components/OrbidiText';

interface FilterItemProps {
  filter: {name: string; key: keyof typeof FilterType};
  index: number;
  onPress: () => void;
}

const FilterItem = ({filter, onPress}: FilterItemProps) => {
  const {currentFilter} = useActionsStore();
  const isActive = currentFilter === filter.key;
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        tw`rounded-3 font-medium bg-white ${isActive ? 'bg-black' : ''}`,
      ]}>
      <View
        style={tw`rounded-3 flex-row h-full px-3 justify-center items-center`}>
        <OrbidiText
          text={filter.name}
          style={tw`text-sm text-${
            isActive ? 'white' : 'textSoft'
          } font-geistMedium`}
        />
      </View>
    </TouchableOpacity>
  );
};

export default function FilterSelector() {
  const {trackEvent} = useEventTrack();

  const {currentFilter, setCurrentFilter} = useActionsStore();
  const {t} = useTranslation();
  const FilterTabs = [
    {
      name: t('proposals.actionDetails.lastActions.filterTabs.approved'),
      key: FilterType.APPROVED,
    },
    {
      name: t('proposals.actionDetails.lastActions.filterTabs.changes'),
      key: FilterType.CHANGES,
    },
    {
      name: t('proposals.actionDetails.lastActions.filterTabs.published'),
      key: FilterType.PUBLISHED,
    },
    {
      name: t('proposals.actionDetails.lastActions.filterTabs.expired'),
      key: FilterType.EXPIRED,
    },
  ];

  const handleFilterChange = (filter: keyof typeof FilterType) => {
    if (filter === currentFilter) return;

    trackEvent('latestActions.filterChanged', {
      filter: filter,
    });
    setCurrentFilter(filter as FilterType);
  };

  return (
    <View style={tw`bg-white rounded-3 overflow-hidden`}>
      <View
        style={tw`justify-center items-center bg-white h-10 rounded-3 overflow-hidden m-1`}>
        <FlatList
          showsHorizontalScrollIndicator={false}
          horizontal={true}
          data={FilterTabs}
          renderItem={({item, index}) => (
            <FilterItem
              filter={item}
              index={index}
              onPress={() => handleFilterChange(item.key)}
            />
          )}
          keyExtractor={item => `${item.name}-${item.key}`}
        />
      </View>
    </View>
  );
}
