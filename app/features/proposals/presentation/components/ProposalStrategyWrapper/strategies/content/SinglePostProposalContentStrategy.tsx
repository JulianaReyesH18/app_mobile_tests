import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {useEffect} from 'react';
import MultipleMediaProposalPreviewScreen from '@app/features/proposals/presentation/screens/preview/MultipleMediaProposalPreviewScreen';
import {useProposalContentContext} from '@app/features/proposals/presentation/hooks/useProposalContentContext';
import {StackNavigation} from '@app/common/navigation/types';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useProposalPreviewStore} from '@app/features/proposals/presentation/stores/proposalPreviewStore';
import useProposalMutations from '@app/features/proposals/presentation/hooks/useProposalMutations';
import ViewProposalFooter from '@app/features/proposals/presentation/screens/view_proposal/components/ViewProposalFooter';
import {DataSuccess} from '@app/common/resources/DataState';

export default function SinglePostProposalContentStrategy() {
  const {setScreenContentContext} = useProposalContentContext();
  const {t} = useTranslation();
  const {currentProposal} = useProposalsStore();
  const {approveProposalMutation} = useProposalMutations();
  const navigation = useNavigation<StackNavigation>();

  const {selectedProposalImageUpload, setSelectedProposalImageUpload} =
    useProposalsStore();
  const {textInputValue} = useProposalPreviewStore();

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

  const secondaryAction = {
    action: () => console.log('Edit pressed'),
    icon: 'pencil-outline',
  };

  useEffect(() => {
    return () => {
      setSelectedProposalImageUpload(null);
    };
  }, []);

  useEffect(() => {
    setScreenContentContext({
      content: <MultipleMediaProposalPreviewScreen />,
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
  }, [selectedProposalImageUpload, textInputValue]);

  return <></>;
}
