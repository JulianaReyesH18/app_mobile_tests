import {useProposalContentContext} from '@app/features/proposals/presentation/hooks/useProposalContentContext';
import useProposalMutations from '@app/features/proposals/presentation/hooks/useProposalMutations';
import ViewProposalFooter from '@app/features/proposals/presentation/screens/view_proposal/components/ViewProposalFooter';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';
import ReelVideoPreview from '../../../ReelVideoPreview';
import {useProposalInteraction} from '../../ProposalInteractionContext';
import {StackNavigation} from '@app/common/navigation/types';
import {useNavigation} from '@react-navigation/native';
import {screenHeight} from '@app/common/constants/deviceConstants';
import {DataSuccess} from '@app/common/resources/DataState';

export default function ReelProposalContentStrategy() {
  const {setScreenContentContext} = useProposalContentContext();
  const {moveIndexForward} = useProposalInteraction();
  const {currentProposal} = useProposalsStore();
  const {t} = useTranslation();

  const {approveProposalMutation} = useProposalMutations();
  const navigation = useNavigation<StackNavigation>();

  const handlePublishProposal = () => {
    approveProposalMutation
      .mutateAsync({proposalId: currentProposal?.uuid!})
      .then(data => {
        if (data instanceof DataSuccess) {
          navigation.goBack();
        }
      });
    moveIndexForward();
  };
  const primaryAction = {
    action: () => handlePublishProposal(),
    icon: '',
    label: t('proposals.viewProposal.publishButton'),
  };

  useEffect(() => {
    setScreenContentContext({
      content: <ReelProposalContent />,
      primaryAction,
      secondaryAction: null,
      tertiaryAction: null,
      title: t('proposals.viewProposal.headerTitle'),
      titleComponent: null,
      footer: (
        <ViewProposalFooter
          primaryAction={primaryAction}
          secondaryAction={null}
          tertiaryAction={null}
        />
      ),
      showUpdatePublicationTime: null,
    });
  }, []);

  return <></>;
}

function ReelProposalContent() {
  return (
    <View style={tw`mb-12 h-${screenHeight * 0.7}px items-center`}>
      <ReelVideoPreview mode="edit" />
    </View>
  );
}
