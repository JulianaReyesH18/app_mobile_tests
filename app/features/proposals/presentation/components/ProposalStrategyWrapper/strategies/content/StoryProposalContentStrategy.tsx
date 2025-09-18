import {StackNavigation} from '@app/common/navigation/types';
import {DataSuccess} from '@app/common/resources/DataState';
import {useProposalContentContext} from '@app/features/proposals/presentation/hooks/useProposalContentContext';
import useProposalMutations from '@app/features/proposals/presentation/hooks/useProposalMutations';
import StoryProposalPreviewScreen from '@app/features/proposals/presentation/screens/preview/StoryProposalPreview/StoryProposalPreviewScreen';
import ViewProposalFooter from '@app/features/proposals/presentation/screens/view_proposal/components/ViewProposalFooter';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useNavigation} from '@react-navigation/native';
import {useEffect} from 'react';
import {useTranslation} from 'react-i18next';

export default function StoryProposalContentStrategy() {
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
    action: primaryActionHandler,
    icon: '',
    label: t('proposals.viewProposal.publishButton'),
  };

  const secondaryAction = {
    action: () => console.log('Edit pressed'),
    icon: 'pencil-outline',
  };

  useEffect(() => {
    setScreenContentContext({
      content: <StoryProposalPreviewScreen />,
      primaryAction,
      secondaryAction,
      tertiaryAction: null,
      title: t('proposals.preview'),
      titleComponent: null,
      showUpdatePublicationTime: false,
      footer: (
        <ViewProposalFooter
          primaryAction={primaryAction}
          secondaryAction={secondaryAction}
          tertiaryAction={null}
        />
      ),
    });
  }, []);

  return <></>;
}
