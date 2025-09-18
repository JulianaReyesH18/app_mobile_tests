import {View, VirtualizedList} from 'react-native';
import tw from 'styles';
import {useTranslation} from 'react-i18next';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import React, {useRef} from 'react';
import {Skeleton} from '@rneui/base';

import {
  AppTabNavigation,
  AppTabRouteConstants,
} from '@app/common/navigation/app_tab_navigator/types';
import {StackNavigation} from '@app/common/navigation/types';

import ProposalItem from './ProposalItem';
import ProposalsListEmptyState from '@app/features/home/presentation/components/ProposalsListEmptyState';
import {screenWidth} from '@app/common/constants/deviceConstants';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';
import HomeSectionTitle from './HomeSectionTitle';
import AiIcon from '@app/common/components/icons/AiIcon';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import useAllProposals from '@app/features/proposals/presentation/hooks/useAllProposals';

const ProposalsList = () => {
  const {trackEvent} = useEventTrack();
  const virtualizedListRef = useRef<VirtualizedList<ProposalEntity>>(null);
  const {setTappedCardUuid} = useProposalsStore();

  const {isLoading, queryProposals} = useAllProposals();

  const {t} = useTranslation();
  const {navigate} = useNavigation<AppTabNavigation & StackNavigation>();

  const proposalsCount = queryProposals?.length ?? 0;
  const hasProposals = proposalsCount > 0;
  const shouldEnableScroll = proposalsCount > 1;
  useFocusEffect(
    React.useCallback(() => {
      if (
        virtualizedListRef?.current &&
        !shouldEnableScroll &&
        queryProposals?.length &&
        queryProposals.length > 0
      ) {
        virtualizedListRef?.current.scrollToIndex({index: 0});
      }
      return () => null;
    }, []),
  );

  const handleSlideEnd = () => {
    trackEvent('home.proposalListSlide');
  };

  const handleNavigateToAllProposals = () => {
    setTappedCardUuid(null);
    navigate(AppTabRouteConstants.Proposals);
  };

  if (isLoading && !hasProposals) {
    const itemWidth = screenWidth / 1.8;
    const itemHeight = itemWidth * 1.25;

    return (
      <Skeleton style={tw`w-${itemWidth}px h-${itemHeight}px rounded-md`} />
    );
  }

  return (
    <>
      <HomeSectionTitle
        icon={<AiIcon fill={tw.color('stateFeature')} />}
        title={`${t('home.proposals')} (${proposalsCount})`}
        enableMore={hasProposals}
        onMorePress={handleNavigateToAllProposals}
      />
      {hasProposals ? (
        <View style={tw`flex-row items-center`}>
          <VirtualizedList
            ref={virtualizedListRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            data={queryProposals}
            onEndReachedThreshold={1}
            initialNumToRender={5}
            maxToRenderPerBatch={5}
            windowSize={5}
            removeClippedSubviews={true}
            renderItem={e => <ProposalItem proposal={e.item} />}
            getItem={(data, index) => data[index]}
            getItemCount={data => data?.length}
            scrollEnabled={shouldEnableScroll}
            keyExtractor={e => e?.uuid}
            onScrollEndDrag={handleSlideEnd}
            scrollEventThrottle={60}
            viewabilityConfig={{
              itemVisiblePercentThreshold: 50,
            }}
          />
        </View>
      ) : (
        <ProposalsListEmptyState />
      )}
    </>
  );
};

export default ProposalsList;
