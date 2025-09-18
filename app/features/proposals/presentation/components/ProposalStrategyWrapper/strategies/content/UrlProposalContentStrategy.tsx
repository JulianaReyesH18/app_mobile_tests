import {useProposalContentContext} from '@app/features/proposals/presentation/hooks/useProposalContentContext';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import {URL_ATTACHMENT_TYPES} from '@app/features/proposals/presentation/constants.ts';
import ViewProposalFooter from '@app/features/proposals/presentation/screens/view_proposal/components/ViewProposalFooter';
import useProposalMutations from '@app/features/proposals/presentation/hooks/useProposalMutations';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '@app/common/navigation/types';
import ExternalPreviewCard from '@app/features/proposals/presentation/screens/preview/StoryProposalPreview/components/ExternalPreviewCard';
import {View} from 'react-native';
import tw from 'styles';
import {DataSuccess} from '@app/common/resources/DataState';

export default function UrlProposalContentStrategy() {
  const {setScreenContentContext} = useProposalContentContext();
  const {t} = useTranslation();
  const {currentProposal} = useProposalsStore();
  const {approveProposalMutation} = useProposalMutations();
  const navigation = useNavigation<StackNavigation>();

  const primaryActionHandler = () => {
    approveProposalMutation
      .mutateAsync({proposalId: currentProposal?.uuid!})
      .then(data => {
        if (data instanceof DataSuccess) {
          navigation.goBack();
        }
      });
  };

  const primaryAction = {
    action: () => primaryActionHandler(),
    icon: '',
    label: t('proposals.viewProposal.finishButton'),
  };

  useEffect(() => {
    setScreenContentContext({
      content: <UrlProposalContent />,
      primaryAction: null,
      secondaryAction: null,
      tertiaryAction: null,
      title: t('proposals.viewProposal.fileScreen.title'),
      titleComponent: null,
      showUpdatePublicationTime: false,
      footer: (
        <ViewProposalFooter
          primaryAction={primaryAction}
          secondaryAction={null}
          tertiaryAction={null}
        />
      ),
    });
  }, []);

  return <></>;
}

function UrlProposalContent() {
  const {setScreenContentContext} = useProposalContentContext();
  const {currentProposal} = useProposalsStore();
  const {t} = useTranslation();

  const attachment = currentProposal?.attachments.find(attachment =>
    URL_ATTACHMENT_TYPES.includes(attachment.type),
  );
  const attachmentType = attachment?.type;

  useEffect(() => {
    setScreenContentContext(prev => ({
      ...prev,
      title: t(
        attachmentType === 'pdf'
          ? 'proposals.viewProposal.fileScreen.title'
          : 'proposals.viewProposal.preview',
      ),
    }));
  }, [attachmentType]);

  return (
    <View style={tw`pb-20`}>
      <ExternalPreviewCard />
    </View>
  );
}
