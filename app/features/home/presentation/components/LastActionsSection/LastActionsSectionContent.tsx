import {useNavigation} from '@react-navigation/native';
import {Skeleton} from '@rneui/base';
import React from 'react';
import {FlatList, View} from 'react-native';
import tw from 'styles';

import ActionItem from '@app/common/components/ActionItem/ActionItem';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import ProposalScreenRouteConstants, {
  ProposalStackNavigation,
} from '@app/common/navigation/proposal_stack_navigator/types';
import {StackNavigation} from '@app/common/navigation/types';
import {ProposalActionEntity} from '@app/features/actions/domain/entities/Action';
import useLastActions from '@app/features/actions/presentation/hooks/useLastActions';
import {ProposalState} from '@app/features/proposals/domain/entities/Proposal';
import useProposalConversation from '@app/features/proposals/presentation/hooks/useProposalConversation';
import HomeSectionTitle from '../HomeSectionTitle';
import ChangesIcon from '@app/common/components/icons/ChangesIcon';
import {useActionsStore} from '@app/features/actions/presentation/stores/actionsStore';
import {useTranslation} from 'react-i18next';
import OrbidiErrorBoundary from '@app/common/components/OrbidiErrorBoundary/OrbidiErrorBoundary';

const LastActionsSectionContent = () => {
  const {lastActions, isLoading} = useLastActions();
  const {trackEvent} = useEventTrack();
  const {t} = useTranslation();
  const {setFeebackConversation} = useProposalConversation({
    proposalId: undefined,
  });
  const {navigate} = useNavigation<ProposalStackNavigation & StackNavigation>();

  const {lastActions: actions} = useActionsStore();
  const hasActions = actions.length > 0;
  const lastActionsToShow = lastActions.slice(0, 3);

  if (!lastActions?.length) return null;

  const renderSkeleton = () => (
    <View style={tw`py-4 flex flex-row gap-3`}>
      <Skeleton style={tw`w-22 aspect-square rounded-md`} />
      <View style={tw`flex-1 gap-4`}>
        <Skeleton style={tw`h-4 rounded-md w-2/3`} />
        <Skeleton style={tw`h-12 rounded-md`} />
      </View>
    </View>
  );

  const handleLastActionPress = (proposalAction: ProposalActionEntity) => {
    trackEvent('home.actionDetailClicked');

    if (
      proposalAction.task_state === ProposalState.TASK_PENDING_TO_APPLY_CHANGES
    ) {
      setFeebackConversation(null);
      navigate(ScreenRouteConstants.ViewProposal, {
        screen: ProposalScreenRouteConstants.ConversationScreen,
        params: {
          proposalId: proposalAction.uuid,
        },
      } as any);
      return;
    }

    navigate(ScreenRouteConstants.ActionsDetailScreen, {
      proposalUuid: proposalAction.uuid,
    });
  };
  const handleNavigateToAllActions = () => {
    navigate(ScreenRouteConstants.ActionsListScreen);
  };

  return (
    <OrbidiErrorBoundary variant="section">
      <View style={tw`mt-3`}>
        <HomeSectionTitle
          icon={
            <ChangesIcon
              width={17}
              height={17}
              fill={tw.color('stateFeature')}
            />
          }
          title={t('home.lastAtions')}
          enableMore={hasActions}
          onMorePress={handleNavigateToAllActions}
        />

        {isLoading ? (
          renderSkeleton()
        ) : (
          <FlatList
            data={lastActionsToShow}
            scrollEnabled={false}
            renderItem={e => (
              <ActionItem
                action={e.item}
                onPress={() => handleLastActionPress(e.item)}
              />
            )}
            contentContainerStyle={tw`p-0`}
            ItemSeparatorComponent={LastActionsSeparator}
          />
        )}
      </View>
    </OrbidiErrorBoundary>
  );
};

const LastActionsSeparator = () => <View style={tw`h-3`} />;

export default LastActionsSectionContent;
