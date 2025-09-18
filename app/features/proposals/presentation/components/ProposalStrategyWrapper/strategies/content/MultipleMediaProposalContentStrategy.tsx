import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {useEffect} from 'react';
import MultipleMediaProposalPreviewScreen from '@app/features/proposals/presentation/screens/preview/MultipleMediaProposalPreviewScreen';
import {useProposalContentContext} from '@app/features/proposals/presentation/hooks/useProposalContentContext';
import {StackNavigation} from '@app/common/navigation/types';
import ViewProposalFooter from '@app/features/proposals/presentation/screens/view_proposal/components/ViewProposalFooter';
import useProposalMutations from '@app/features/proposals/presentation/hooks/useProposalMutations';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {DataSuccess} from '@app/common/resources/DataState';

export default function MultipleMediaProposalContentStrategy() {
  const {setScreenContentContext} = useProposalContentContext();
  const {t} = useTranslation();
  const navigation = useNavigation<StackNavigation>();
  const {currentProposal} = useProposalsStore();
  const {approveProposalMutation} = useProposalMutations();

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
    label: t('proposals.viewProposal.publishButton'),
  };

  useEffect(() => {
    setScreenContentContext({
      content: <MultipleMediaProposalPreviewScreen />,
      primaryAction,
      secondaryAction: null,
      tertiaryAction: null,
      title: t('proposals.preview'),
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
