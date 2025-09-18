import {View} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import MultipleMediaProposalContentStrategy from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/strategies/content/MultipleMediaProposalContentStrategy';
import SinglePostProposalContentStrategy from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/strategies/content/SinglePostProposalContentStrategy';
import UrlProposalContentStrategy from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/strategies/content/UrlProposalContentStrategy';
import StoryProposalContentStrategy from '../../components/ProposalStrategyWrapper/strategies/content/StoryProposalContentStrategy';
import ReelProposalContentStrategy from '../../components/ProposalStrategyWrapper/strategies/content/ReelProposalContentStrategy';
import AppBar from '@app/common/components/AppBar';
import {
  ProposalContentStrategyDefiner,
  ProposalsContentStrategiesMap,
} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/ProposalContentStrategyDefiner';
import {ProposalContentContext} from '@app/features/proposals/presentation/hooks/useProposalContentContext';
import {
  ProposalScreenContentContextValue,
  ProposalScreenContentStrategy,
} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/types';

import {
  ProposalEntity,
  ProposalMode,
  ProposalType,
} from '@app/features/proposals/domain/entities/Proposal.ts';
import tw from 'styles';
import {KeyboardAvoidingView, SafeAreaView} from 'react-native';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import EventUtils from '@app/common/utils/EventUtils';
import {
  PreviewScreenModes,
  useProposalPreviewStore,
} from '@app/features/proposals/presentation/stores/proposalPreviewStore';
import {useEventTrack} from '@app/common/hooks/useEventTrack';

const ViewProposalStrategies: ProposalsContentStrategiesMap = {
  [ProposalMode.STORIES]: <StoryProposalContentStrategy />,
  [ProposalMode.SINGLE_MULTIMEDIA_POST]: <SinglePostProposalContentStrategy />,
  [ProposalMode.MULTIPLE_MULTIMEDIA_POST]: (
    <MultipleMediaProposalContentStrategy />
  ),
  [`${ProposalType.INFO}-${ProposalMode.SINGLE_MULTIMEDIA_POST}`]: (
    <UrlProposalContentStrategy />
  ),
  [ProposalMode.SINGLE_VIDEO_POST]: <ReelProposalContentStrategy />,
  [ProposalMode.EXTERNAL]: <UrlProposalContentStrategy />,
};

const ViewProposalScreen = ({route}: {route: any}) => {
  const {trackEvent} = useEventTrack();
  const {setPreviewScreenMode} = useProposalPreviewStore();
  const {proposals, setCurrentProposal} = useProposalsStore();
  useTrackPageView('proposals.previewScreenView');
  const {proposalId} = route.params || {};

  const _handleDeepLink = useCallback(() => {
    if (!proposalId) return;
    const currentProposal = proposals?.find(
      (proposal: ProposalEntity) => proposal.uuid === proposalId,
    );
    setCurrentProposal(currentProposal);

    const eventProperties = EventUtils.buildEventProperties(currentProposal);
    trackEvent('proposals.editProposal', eventProperties);
    setPreviewScreenMode(PreviewScreenModes.edit);
  }, [proposals, proposalId]);

  useEffect(() => {
    _handleDeepLink();
  }, [_handleDeepLink]);

  const [contentStrategy, setContentStrategy] =
    useState<ProposalScreenContentStrategy>({
      content: null,
      primaryAction: null,
      secondaryAction: null,
      tertiaryAction: null,
      title: null,
      titleComponent: null,
      footer: null,
      showUpdatePublicationTime: null,
    });

  const contextValue: ProposalScreenContentContextValue = {
    contentContext: contentStrategy,
    setScreenContentContext: setContentStrategy,
  };

  return (
    <ProposalContentContext.Provider value={contextValue}>
      <ProposalContentStrategyDefiner strategies={ViewProposalStrategies} />

      <KeyboardAvoidingView behavior={'height'} style={tw`flex-1`}>
        <SafeAreaView style={tw`flex-1`}>
          <View style={tw`flex-1 `}>
            <AppBar title={contentStrategy.title ?? ''} leadingIcon="close" />
            {contentStrategy.content}
            {contentStrategy.footer}
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </ProposalContentContext.Provider>
  );
};

export default ViewProposalScreen;
