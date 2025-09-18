import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {StackNavigation} from '@app/common/navigation/types';
import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';
import {useProposalInteraction} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/ProposalInteractionContext';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useNavigation} from '@react-navigation/native';
import {useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import useProposalMutations from '@app/features/proposals/presentation/hooks/useProposalMutations.ts';
import {useQueryClient} from '@tanstack/react-query';

function InfoProposalInteractionStrategy() {
  const queryClient = useQueryClient();
  const {t} = useTranslation();
  const {setStrategyContext, topProposalIndex, moveIndexForward} =
    useProposalInteraction();

  const {navigate} = useNavigation<StackNavigation>();
  const {setCurrentProposal, skipProposal, proposals} = useProposalsStore();
  const {approveProposalMutation} = useProposalMutations();

  const onTouch = (proposal: ProposalEntity) => {
    setCurrentProposal(proposal);
    navigate(ScreenRouteConstants.ViewProposal);
  };

  const onSwipeTop = (proposal: ProposalEntity) => {
    skipProposal(proposal?.uuid);
    moveIndexForward();
  };

  const approveProposal = () => {
    const topProposal = proposals?.[topProposalIndex];
    console.log('approveProposal Info', topProposal?.uuid!);
    approveProposalMutation.mutate(
      {
        proposalId: topProposal?.uuid!,
      },
      {
        onSuccess: () => {
          console.log('onSuccess');
          queryClient.invalidateQueries({queryKey: ['proposals']});
          moveIndexForward();
        },
      },
    );
  };

  const onSwipeRight = () => approveProposal();

  useEffect(() => {
    const topProposal = proposals?.[topProposalIndex];

    const primaryAction = topProposal
      ? {
          icon: 'check',
          action: () => {
            approveProposal();
          },
          label: t('proposals.acceptButton'),
        }
      : null;

    setStrategyContext({
      onSwipeLeft: null,
      onSwipeRight: onSwipeRight,
      onTouch,
      primaryAction,
      secondaryAction: null,
      tertiaryAction: null,
      onSwipeTop,
    });
  }, [topProposalIndex]);

  return <></>;
}

export {InfoProposalInteractionStrategy};
