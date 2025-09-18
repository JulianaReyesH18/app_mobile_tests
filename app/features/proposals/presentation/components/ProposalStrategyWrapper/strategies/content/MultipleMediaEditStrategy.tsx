import React, {useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import {ScrollView} from 'react-native';
import tw from 'styles';
import LoadingIndicator from '@app/common/components/LoadingIndicator';

import EditProposalHeader from '@app/features/proposals/presentation/components/EditProposalHeader';
import {useProposalContentContext} from '@app/features/proposals/presentation/hooks/useProposalContentContext';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import MultipleMediaPreviewCard from '@app/features/proposals/presentation/screens/preview/StoryProposalPreview/components/MultipleMediaPreviewCard';
import {
  PreviewScreenModes,
  useProposalPreviewStore,
} from '@app/features/proposals/presentation/stores/proposalPreviewStore';
import ChangeRequestFooter from '../../../ChangeRequest/ChangeRequestFooter';

export default function MultipleMediaEditStrategy() {
  const {setScreenContentContext} = useProposalContentContext();
  const {setPreviewScreenMode} = useProposalPreviewStore();

  useEffect(() => {
    setPreviewScreenMode(PreviewScreenModes.readonly);
    setScreenContentContext({
      content: <MultipleMediaProposalEditContent />,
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

function MultipleMediaProposalEditContent() {
  const {t} = useTranslation();
  const {currentProposal} = useProposalsStore();

  if (!currentProposal)
    return <LoadingIndicator text={t('auth.login.loading')} />;

  return (
    <ScrollView
      contentContainerStyle={tw`items-center`}
      showsVerticalScrollIndicator={false}>
      <EditProposalHeader
        title={t('proposals.changeProposal.requestChanges')}
      />
      <MultipleMediaPreviewCard />
    </ScrollView>
  );
}
