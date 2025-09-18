import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import LoadingIndicator from '@app/common/components/LoadingIndicator';
import useProposalConversation from '../../hooks/useProposalConversation';
import ConversationBody from './components/ConversationBody/ConversationBody';
import ConversationHeader from './components/ConversationHeader';
import useProposalById from '../../hooks/useProposalById';
import {t} from 'i18next';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';
import ConversationFooter from './components/ConversationFooter/ConversationFooter';
import tw from 'styles';
import useProposalFeedbackInfo from '../../hooks/useProposalFeedbackInfo';

export type ConversationScreenParams = {
  params?: any;
};

const ConversationScreen = ({route}: {route: ConversationScreenParams}) => {
  useTrackPageView('feedbackConversation.screenView');
  const proposalId = route?.params?.proposalId;
  const {feedbackConversation, isLoading} = useProposalConversation({
    proposalId: proposalId,
  });
  const isLoadingChat = isLoading || !feedbackConversation;
  const {limit, done} = useProposalFeedbackInfo({
    proposalId,
  });

  useProposalById(proposalId);

  if (isLoadingChat) {
    return (
      <LoadingIndicator
        text={t('proposals.conversation.loadingConversation')}
      />
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={tw`flex-1`}>
      <SafeAreaView style={tw`flex-1`}>
        <StatusBar backgroundColor="#FFFFFF" barStyle={'dark-content'} />
        <ConversationHeader limit={limit} done={done} />
        <ConversationBody limit={limit} done={done} />
        <ConversationFooter proposalId={proposalId} />
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default ConversationScreen;
