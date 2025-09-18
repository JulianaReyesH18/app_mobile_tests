import React, {useCallback, useEffect} from 'react';
import ActionItem from '@app/common/components/ActionItem/ActionItem';
import AppBar from '@app/common/components/AppBar';
import {useTranslation} from 'react-i18next';
import {
  ActivityIndicator,
  VirtualizedList,
  RefreshControl,
  SafeAreaView,
  View,
} from 'react-native';
import tw from 'styles';
import {FilterType, useActionsStore} from '../../stores/actionsStore';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import FilterSelector from '../../components/FilterSelector';
import useLastActions from '../../hooks/useLastActions';
import {ProposalActionEntity} from '@app/features/actions/domain/entities/Action';
import {ProposalState} from '@app/features/proposals/domain/entities/Proposal';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import ProposalScreenRouteConstants, {
  ProposalStackNavigation,
} from '@app/common/navigation/proposal_stack_navigator/types';
import {StackNavigation} from '@app/common/navigation/types';
import useProposalConversation from '@app/features/proposals/presentation/hooks/useProposalConversation';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';

type RenderActionItemProps = {
  item: ProposalActionEntity;
  index: number;
  currentFilter: FilterType;
  onActionPress: (item: ProposalActionEntity) => void;
};

const RenderActionItem = ({
  item,
  index,
  currentFilter,
  onActionPress,
}: RenderActionItemProps) => {
  const shouldDisableActionItem =
    currentFilter === FilterType.EXPIRED && index > 2;

  return (
    <ActionItem
      action={item}
      onPress={() => onActionPress(item)}
      disabled={shouldDisableActionItem}
      pausedVideo
      currentFilter={currentFilter}
    />
  );
};

const ActionsListScreen = () => {
  const {currentFilter, setCurrentFilter, clearLastActions} = useActionsStore();
  const {t} = useTranslation();
  const {trackEvent} = useEventTrack();
  const {setFeebackConversation, toggleConversationMutation} =
    useProposalConversation({
      proposalId: undefined,
    });
  const {conversationToClose, clearConversationToClose} = useProposalsStore();

  const {navigate} = useNavigation<ProposalStackNavigation & StackNavigation>();

  useFocusEffect(
    useCallback(() => {
      trackEvent('latestActions.screenView');
    }, []),
  );

  useEffect(() => {
    if (conversationToClose) {
      toggleConversationMutation.mutate(
        {
          isBidirectional: false,
          addCloseMessage: true,
        },
        {
          onSuccess: () => {
            clearConversationToClose();
          },
        },
      );
    }
  }, []);

  const {
    lastActions,
    fetchNextPage,
    hasNextPage,
    refetch,
    isFetchingNextPage,
    isRefetching,
    isLoading,
  } = useLastActions();

  useEffect(() => {
    return () => {
      setCurrentFilter(FilterType.APPROVED);
      setFeebackConversation(null);
      clearLastActions();
    };
  }, []);

  const handleLastActionPress = useCallback(
    (proposalAction: ProposalActionEntity) => {
      trackEvent('home.actionDetailClicked');

      if (
        proposalAction.task_state ===
        ProposalState.TASK_PENDING_TO_APPLY_CHANGES
      ) {
        setFeebackConversation(null);
        navigate(ScreenRouteConstants.ViewProposal, {
          screen: ProposalScreenRouteConstants.ConversationScreen,
          params: {proposalId: proposalAction.uuid},
        });
      } else {
        navigate(ScreenRouteConstants.ActionsDetailScreen, {
          proposalUuid: proposalAction.uuid,
        });
      }
    },
    [],
  );

  const handleFetchNextPage = () => {
    if (hasNextPage) {
      fetchNextPage();
    }
  };

  const renderSeparator = () => <View style={tw`h-3`} />;

  return (
    <SafeAreaView style={tw`flex-1`}>
      <AppBar
        title={t('proposals.actionDetails.lastActions.title')}
        titleFontSize={22}
        showOrbidiIsotype={false}
      />
      <View style={tw`bg-background mx-2`}>
        <FilterSelector />
      </View>
      <View style={tw`bg-background mx-1 flex-1`}>
        <VirtualizedList
          data={lastActions}
          onEndReached={handleFetchNextPage}
          onEndReachedThreshold={1}
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={5}
          removeClippedSubviews={true}
          renderItem={({
            item,
            index,
          }: {
            item: ProposalActionEntity;
            index: number;
          }) => {
            return (
              <RenderActionItem
                item={item}
                index={index}
                currentFilter={currentFilter}
                onActionPress={handleLastActionPress}
              />
            );
          }}
          getItem={(data, index) => data[index]}
          getItemCount={data => data.length}
          ItemSeparatorComponent={renderSeparator}
          contentContainerStyle={tw`top-4 android:pb-16 ios:pb-12`}
          keyExtractor={(item, index) => item.uuid || `history-item-${index}`}
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
          }
          ListFooterComponent={
            (isFetchingNextPage || isLoading) && !isRefetching ? (
              <ActivityIndicator style={tw`my-4`} size="small" color="#000" />
            ) : null
          }
          viewabilityConfig={{
            itemVisiblePercentThreshold: 50,
          }}
          getItemLayout={(data, index) => ({
            length: 96,
            offset: 96 * index,
            index,
          })}
        />
      </View>
    </SafeAreaView>
  );
};

export default ActionsListScreen;
