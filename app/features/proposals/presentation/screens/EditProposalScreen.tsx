import React, {useState} from 'react';

import {ProposalMode} from '@app/features/proposals/domain/entities/Proposal.ts';
import {
  ProposalContentStrategyDefiner,
  ProposalsContentStrategiesMap,
} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/ProposalContentStrategyDefiner';
import SinglePostProposalEditContentStrategy from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/strategies/content/SinglePostProposalEditContentStrategy';
import {
  ProposalScreenContentContextValue,
  ProposalScreenContentStrategy,
} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/types';
import {ProposalContentContext} from '@app/features/proposals/presentation/hooks/useProposalContentContext';
import StoryProposalEditContentStrategy from '../components/ProposalStrategyWrapper/strategies/content/StoryProposalEditContentStrategy';
import ReelProposalEditContentStrategy from '../components/ProposalStrategyWrapper/strategies/content/ReelProposalEditContentStrategy';
import MultipleMediaEditStrategy from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/strategies/content/MultipleMediaEditStrategy';
import ExternalEditStrategy from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/strategies/content/ExternalEditStrategy';
import {KeyboardAvoidingView, Platform, SafeAreaView} from 'react-native';
import tw from 'styles';
import {View} from 'react-native';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';

const EditProposalStrategies: ProposalsContentStrategiesMap = {
  [ProposalMode.SINGLE_MULTIMEDIA_POST]: (
    <SinglePostProposalEditContentStrategy />
  ),
  [ProposalMode.STORIES]: <StoryProposalEditContentStrategy />,
  [ProposalMode.SINGLE_VIDEO_POST]: <ReelProposalEditContentStrategy />,
  [ProposalMode.MULTIPLE_MULTIMEDIA_POST]: <MultipleMediaEditStrategy />,
  [ProposalMode.EXTERNAL]: <ExternalEditStrategy />,
};

export default function EditProposalScreen() {
  useTrackPageView('requestChanges.screenView');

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
      <ProposalContentStrategyDefiner strategies={EditProposalStrategies} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        style={tw`flex-1`}>
        <SafeAreaView style={tw`flex-1`}>
          <View style={tw`flex-1`}>
            {contentStrategy.content}
            {contentStrategy.footer}
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </ProposalContentContext.Provider>
  );
}
