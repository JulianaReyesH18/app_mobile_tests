import React, {useEffect, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {SafeAreaView, ScrollView} from 'react-native';
import tw from 'styles';

import LoadingIndicator from '@app/common/components/LoadingIndicator';
import EditProposalHeader from '@app/features/proposals/presentation/components/EditProposalHeader';
import {useProposalContentContext} from '@app/features/proposals/presentation/hooks/useProposalContentContext';
import StoryPreviewCard from '@app/features/proposals/presentation/screens/preview/StoryProposalPreview/components/StoryPreviewCard';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import ChangeRequestFooter from '@app/features/proposals/presentation/components/ChangeRequest/ChangeRequestFooter';

export default function StoryProposalEditContentStrategy() {
  const {setScreenContentContext} = useProposalContentContext();

  useEffect(() => {
    setScreenContentContext({
      content: <StoryProposalEditContent />,
      primaryAction: null,
      secondaryAction: null,
      tertiaryAction: null,
      title: null,
      titleComponent: <EditProposalHeader />,
      footer: <ChangeRequestFooter />,
      showUpdatePublicationTime: false,
    });
  }, []);

  return <></>;
}

function StoryProposalEditContent() {
  const {t} = useTranslation();
  const {currentProposal} = useProposalsStore();

  const scrollViewRef = useRef<ScrollView>(null);

  if (!currentProposal)
    return <LoadingIndicator text={t('auth.login.loading')} />;

  return (
    <SafeAreaView style={tw`pt-4 flex-1`}>
      <EditProposalHeader
        title={t('proposals.changeProposal.requestChanges')}
      />
      <ScrollView
        style={tw`overflow-visible mb-8 mx-4`}
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}>
        <StoryPreviewCard />
      </ScrollView>
    </SafeAreaView>
  );
}
