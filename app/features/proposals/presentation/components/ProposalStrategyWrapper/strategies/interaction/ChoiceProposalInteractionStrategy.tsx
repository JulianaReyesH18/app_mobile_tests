import {useNavigation} from '@react-navigation/native';
import React, {useCallback, useEffect, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import {useProposalInteraction} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/ProposalInteractionContext';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import DiscardProposalBottomSheetModal from '../../../DiscardProposalBottomSheetModal';
import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {
  PreviewScreenModes,
  useProposalPreviewStore,
} from '@app/features/proposals/presentation/stores/proposalPreviewStore';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {StackNavigation} from '@app/common/navigation/types';
import EventUtils from '@app/common/utils/EventUtils';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {useTinderCardSwipe} from '@app/features/proposals/presentation/hooks/useTinderCardSwipe';
import useProposalMutations from '@app/features/proposals/presentation/hooks/useProposalMutations';
import {useQueryClient} from '@tanstack/react-query';
import useAllProposals from '@app/features/proposals/presentation/hooks/useAllProposals';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';

function ChoiceProposalInteractionStrategy() {
  const {trackEvent} = useEventTrack();
  const {setStrategyContext, topProposalIndex, moveIndexForward} =
    useProposalInteraction();

  const {swipeBack} = useTinderCardSwipe();
  const {setPreviewScreenMode} = useProposalPreviewStore();
  const {selectedAccountUuid, selectedAccount} = useSelectedAccount();
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();
  const {showAlert} = userGlobalAlertStore();
  const {setCurrentProposal, skipProposal, proposals} = useProposalsStore();
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const {approveProposalMutation} = useProposalMutations();
  const queryClient = useQueryClient();

  const onSwipeRight = (_proposal: ProposalEntity) => {
    const topProposal = proposals?.[topProposalIndex];
    approveProposalMutation.mutate(
      {
        proposalId: topProposal?.uuid!,
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: useAllProposals.getQueryKey({
              accountId: selectedAccountUuid,
            }),
          });
        },
      },
    );
  };

  const onSwipeLeft = (proposal: ProposalEntity) => {
    bottomSheetModalRef.current?.present(proposal);
  };

  const onSwipeTop = (proposal: ProposalEntity) => {
    swipeBack();
    skipProposal(proposal?.uuid);
  };

  const onTouch = (proposal: ProposalEntity) => {
    const eventProperties = EventUtils.buildEventProperties(proposal);
    trackEvent('proposals.editProposal', eventProperties);
    setCurrentProposal(proposal);
    setPreviewScreenMode(PreviewScreenModes.edit);
    navigate(ScreenRouteConstants.ViewProposal);
  };

  const primaryAction = {
    icon: 'clock-time-three-outline',
    action: (proposal: ProposalEntity) => {
      onSwipeRight && onSwipeRight(proposal);
      showAlert({
        message: t('proposals.notification.success'),
        type: 'success',
      });
    },
    label: t('proposals.scheduleButton'),
  };

  const secondaryAction = {
    icon: 'pencil-outline',
    action: (proposal: ProposalEntity) => onTouch && onTouch(proposal),
  };

  useEffect(() => {
    setStrategyContext({
      onSwipeLeft,
      onSwipeRight,
      onSwipeTop,
      onTouch,
      primaryAction,
      secondaryAction,
      tertiaryAction: null,
    });
  }, []);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={2}
        opacity={0.8}
      />
    ),
    [],
  );

  function handleOnDismiss() {
    swipeBack();
  }

  function handleCloseBottomSheet() {
    bottomSheetModalRef.current?.dismiss();
    handleOnDismiss();
  }

  return (
    <BottomSheetModal
      ref={bottomSheetModalRef}
      index={0}
      enableDynamicSizing
      enableDismissOnClose={true}
      backdropComponent={renderBackdrop}
      handleComponent={null}
      onDismiss={handleOnDismiss}>
      {data => {
        return (
          <BottomSheetView>
            <DiscardProposalBottomSheetModal
              data={data}
              onClose={handleCloseBottomSheet}
            />
          </BottomSheetView>
        );
      }}
    </BottomSheetModal>
  );
}

export {ChoiceProposalInteractionStrategy};
