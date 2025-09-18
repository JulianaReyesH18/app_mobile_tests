import React, {useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {Vibration} from 'react-native';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';
import {useProposalsStore} from '../../stores/proposalStore';
import UndoButton from '../../components/UndoButton/Undobutton';
import useProposalMutations from '../useProposalMutations';
import {useTinderCardSwipe} from '../useTinderCardSwipe';

const PROPOSAL_NOTIFICATION_TIMEOUT = 5000;
const DELAY_TIME = 250;

export const useProposalActions = () => {
  const {
    lastApprovedProposal: lastApprovedProposalStore,
    setLastApprovedProposal: setLastApprovedProposalStore,
    clearLastApprovedProposal,
    undoLastApprovedProposal,
    approveProposal,
  } = useProposalsStore();
  const isPressedRef = useRef(false);
  const {swipeRight, swipeTop, swipeBack} = useTinderCardSwipe();
  const {t} = useTranslation();
  const {showAlert, hideAlert} = userGlobalAlertStore();
  const {approveProposalMutation} = useProposalMutations();

  const handleProposalAction = (swipe: () => void) => {
    isPressedRef.current = true;

    const executeSwipe = () => {
      swipe();
    };
    executeSwipe();
  };

  const handleApproveProposal = (proposal: ProposalEntity) => {
    if (lastApprovedProposalStore?.uuid !== proposal.uuid) {
      approveProposal(lastApprovedProposalStore?.uuid || '');
      approveProposalMutation.mutate({
        proposalId: lastApprovedProposalStore?.uuid || '',
      });
      setLastApprovedProposalStore(proposal);
      setTimeout(() => {
        handleProposalAction(swipeRight);
      }, DELAY_TIME);
      return;
    }

    handleProposalAction(swipeRight);
  };
  const handleSkipProposal = () => handleProposalAction(swipeTop);

  const handleOnSwipeRight = (proposal: ProposalEntity) => {
    setLastApprovedProposalStore(proposal);

    if (lastApprovedProposalStore?.uuid !== proposal.uuid) {
      approveProposal(lastApprovedProposalStore?.uuid || '');
      approveProposalMutation.mutate({
        proposalId: lastApprovedProposalStore?.uuid || '',
      });
      clearLastApprovedProposal();
    }
    setLastApprovedProposalStore(proposal);

    showAlert({
      message: t('proposals.notification.success'),
      type: 'success',
      timeout: PROPOSAL_NOTIFICATION_TIMEOUT,
      onShow: () => {
        Vibration.vibrate(200);
      },
      onTimeout: () => {
        const proposalId = proposal?.uuid || '';
        approveProposalMutation.mutate(
          {
            proposalId,
          },
          {
            onSuccess: () => {
              approveProposal(proposalId);
            },
          },
        );
      },
      actionComponent: (
        <UndoButton
          proposal={proposal}
          onPress={() => {
            Vibration.vibrate(40);
            undoLastApprovedProposal();
            clearLastApprovedProposal();
            swipeBack();
            hideAlert();
          }}
        />
      ),
    });
  };

  return {
    handleApproveProposal,
    handleSkipProposal,
    handleOnSwipeRight,
  };
};
