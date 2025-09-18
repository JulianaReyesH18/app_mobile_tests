import {
  AppTabNavigation,
  AppTabRouteConstants,
} from '@app/common/navigation/app_tab_navigator/types';
import {StackNavigation} from '@app/common/navigation/types';
import {useNavigation} from '@react-navigation/native';
import {useProposalsStore} from '../stores/proposalStore';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {useTranslation} from 'react-i18next';
import {useMemo} from 'react';
import {ButtonType} from '@app/common/components/PrimaryButton';
import {ProposalState} from '../../domain/entities/Proposal';
import useProposalMutations from './useProposalMutations';
import useProposalConversation from './useProposalConversation';
import {AI_SUPPORT_PROPOSAL_MODES} from '../constants';

interface UseDiscardChangesModalProps {
  feedbackGiven: boolean;
}
const useDiscardChangesModal = ({
  feedbackGiven,
}: UseDiscardChangesModalProps) => {
  const {goBack} = useNavigation<StackNavigation>();
  const {navigate} = useNavigation<AppTabNavigation & StackNavigation>();
  const {currentProposal, approveProposal, setFeedbackMessagesCount} =
    useProposalsStore();
  const {showAlert} = userGlobalAlertStore();
  const {t} = useTranslation();
  const {updateProposalStateMutation, deleteFeedbackMutation} =
    useProposalMutations();
  const {toggleConversationMutation} = useProposalConversation({
    proposalId: currentProposal?.uuid || '',
  });
  const proposalDoesNotSupportAiaAgent = !AI_SUPPORT_PROPOSAL_MODES.includes(
    currentProposal?.mode!,
  );

  const finishRequestCommonConfig = {
    title: t(
      'proposals.conversation.discardChangeRequestIncompleteFeedback.title',
    ),
    description: t(
      'proposals.conversation.discardChangeRequestIncompleteFeedback.description',
    ),
    primaryButtonText: t(
      'proposals.conversation.discardChangeRequestIncompleteFeedback.agreeButtonText',
    ),
    primaryButtonType: ButtonType.WARNING,
    secondaryButtonText: t(
      'proposals.conversation.discardChangeRequestIncompleteFeedback.cancelButtonText',
    ),
    secondaryButtonType: ButtonType.SECONDARY,
  };

  const cancelRequestCommonConfig = {
    title: t('proposals.conversation.discardChangeRequestNoFeedback.title'),
    description: t(
      'proposals.conversation.discardChangeRequestNoFeedback.description',
    ),
    primaryButtonText: t(
      'proposals.conversation.discardChangeRequestNoFeedback.agreeButtonText',
    ),
    primaryButtonType: ButtonType.WARNING,
    secondaryButtonText: t(
      'proposals.conversation.discardChangeRequestNoFeedback.cancelButtonText',
    ),
    secondaryButtonType: ButtonType.SECONDARY,
  };

  const handleFinishRequestSuccess = () => {
    approveProposal(currentProposal?.uuid || '');
    setFeedbackMessagesCount(0);
    goBack();
    navigate(AppTabRouteConstants.Proposals);
    showAlert({
      title: t('proposals.conversation.changeRequestSuccess.title'),
      message: t('proposals.conversation.changeRequestSuccess.message'),
      type: 'success',
      showIcon: true,
      iconPosition: 'start',
    });
  };

  const handleCancelRequestAiSupport = () => {
    deleteFeedbackMutation.mutate(
      {proposalId: currentProposal?.uuid || ''},
      {
        onSuccess: () => {
          setFeedbackMessagesCount(0);
          goBack();
          navigate(AppTabRouteConstants.Proposals);
        },
      },
    );
  };

  const handleFinishRequestAiSupport = () => {
    updateProposalStateMutation.mutate(
      {
        proposalId: currentProposal?.uuid || '',
        targetState: ProposalState.TASK_PENDING_TO_APPLY_CHANGES,
      },
      {
        onSuccess: handleFinishRequestSuccess,
      },
    );
  };

  const handleFinishRequest = () => {
    toggleConversationMutation.mutate(
      {
        isBidirectional: false,
        addCloseMessage: true,
      },
      {
        onSuccess: handleFinishRequestSuccess,
      },
    );
  };

  const handleCancelRequest = () => {
    deleteFeedbackMutation.mutate(
      {proposalId: currentProposal?.uuid || ''},
      {
        onSuccess: () => {
          setFeedbackMessagesCount(0);
          goBack();
          navigate(AppTabRouteConstants.Proposals);
        },
      },
    );
  };

  const modalConfig = useMemo(() => {
    if (proposalDoesNotSupportAiaAgent) {
      if (feedbackGiven) {
        return {
          ...finishRequestCommonConfig,
          primaryButtonOnPress: goBack,
          secondaryButtonOnPress: handleFinishRequest,
        };
      }

      return {
        ...cancelRequestCommonConfig,
        primaryButtonOnPress: goBack,
        secondaryButtonOnPress: handleCancelRequest,
      };
    }

    if (feedbackGiven) {
      return {
        ...finishRequestCommonConfig,
        primaryButtonOnPress: goBack,
        secondaryButtonOnPress: handleFinishRequestAiSupport,
      };
    }
    return {
      ...cancelRequestCommonConfig,
      primaryButtonOnPress: goBack,
      secondaryButtonOnPress: handleCancelRequestAiSupport,
    };
  }, [feedbackGiven]);

  return {
    modalConfig,
  };
};

export default useDiscardChangesModal;
