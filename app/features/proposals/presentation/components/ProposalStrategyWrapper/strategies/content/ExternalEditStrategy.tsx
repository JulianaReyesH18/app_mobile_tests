import React, {useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';

import LoadingIndicator from '@app/common/components/LoadingIndicator';
import EditProposalHeader from '@app/features/proposals/presentation/components/EditProposalHeader';
import {useProposalContentContext} from '@app/features/proposals/presentation/hooks/useProposalContentContext';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {screenHeight} from '@app/common/constants/deviceConstants.ts';
import ChangeRequestFooter from '../../../ChangeRequest/ChangeRequestFooter';
import ExternalPreviewCard from '@app/features/proposals/presentation/screens/preview/StoryProposalPreview/components/ExternalPreviewCard';

export default function ExternalEditStrategy() {
  const {setScreenContentContext} = useProposalContentContext();

  useEffect(() => {
    setScreenContentContext({
      content: <MultipleMediaProposalEditContent />,
      primaryAction: null,
      secondaryAction: null,
      tertiaryAction: null,
      title: null,
      titleComponent: <EditProposalHeader />,
      footer: (
        <View style={tw`bottom-14`}>
          <ChangeRequestFooter />
        </View>
      ),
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
    <View style={tw`h-full`}>
      <EditProposalHeader
        title={t('proposals.changeProposal.requestChanges')}
      />
      <View style={tw`w-full h-${screenHeight * 0.8}px`}>
        <ExternalPreviewCard />
      </View>
    </View>
  );
}
