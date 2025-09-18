import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {StackNavigation} from '@app/common/navigation/types';
import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';
import {useProposalInteraction} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/ProposalInteractionContext';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import {useNavigation} from '@react-navigation/native';
import {useCallback, useEffect, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import PostponeProposalBottomSheetModal from '../../../input_proposal/PostponeProposalBottomSheetModal';

function InputProposalInteractionStrategy() {
  const {t} = useTranslation();
  const {setStrategyContext, moveIndexForward} = useProposalInteraction();
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const {navigate} = useNavigation<StackNavigation>();
  const {setCurrentProposal, skipProposal} = useProposalsStore();

  const onTouch = (proposal: ProposalEntity) => {
    setCurrentProposal(proposal);
    navigate(ScreenRouteConstants.ViewProposal);
  };

  const onSwipeTop = (proposal: ProposalEntity) => {
    skipProposal(proposal?.uuid);
    moveIndexForward();
  };

  const primaryAction = {
    icon: 'arrow-right',
    action: () => console.log('Primary action pressed'),
    label: t('proposals.completeButton'),
  };

  const secondaryAction = {
    icon: 'alarm-snooze',
    action: () => bottomSheetModalRef.current?.present({}),
  };

  useEffect(() => {
    setStrategyContext({
      onSwipeLeft: null,
      onSwipeRight: null,
      onTouch,
      primaryAction,
      secondaryAction,
      tertiaryAction: null,
      onSwipeTop,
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

  function handleOnDismiss() {}

  return (
    <BottomSheetModal
      ref={bottomSheetModalRef}
      index={0}
      enableDynamicSizing
      enableDismissOnClose={true}
      backdropComponent={renderBackdrop}
      onDismiss={handleOnDismiss}>
      {data => (
        <BottomSheetView>
          <PostponeProposalBottomSheetModal data={data} />
        </BottomSheetView>
      )}
    </BottomSheetModal>
  );
}

export {InputProposalInteractionStrategy};
