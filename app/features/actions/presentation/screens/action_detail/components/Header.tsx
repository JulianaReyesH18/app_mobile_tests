import React, {useCallback, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Icon} from 'react-native-paper';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import tw from 'styles';
import ActionItemStatus from '@app/common/components/ActionItem/ActionItemStatus';
import {
  ProposalState,
  ProposalType,
} from '@app/features/proposals/domain/entities/Proposal';
import {TouchableWithoutFeedback} from 'react-native-gesture-handler';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import RestoreProposalBottomSheetModal from './RestoreProposalBottomSheetModal/RestoreProposalBottomSheetModal';
import AppBar from '@app/common/components/AppBar';

const Header = () => {
  const {t} = useTranslation();
  const {currentProposal} = useProposalsStore();
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const isInfoType = currentProposal?.type === ProposalType.INFO;
  const isExpired =
    currentProposal?.task_state === ProposalState.TASK_DISCARDED;
  const isPendingToApplyChanges =
    currentProposal?.task_state === ProposalState.TASK_PENDING_TO_APPLY_CHANGES;

  const hideRestoreButton = isInfoType || isExpired || isPendingToApplyChanges;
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

  return (
    <View>
      <AppBar
        leadingIcon="close"
        title={t('proposals.actionDetails.previewTitle')}
        bottomComponent={
          <TouchableWithoutFeedback
            style={tw`flex-row items-center justify-center`}
            onPress={() => {
              if (!hideRestoreButton) {
                bottomSheetModalRef.current?.present(currentProposal);
              }
            }}>
            <ActionItemStatus taskState={currentProposal?.task_state || ''} />
            {!hideRestoreButton && <Icon source="chevron-down" size={18} />}
          </TouchableWithoutFeedback>
        }
        containerStyle={tw`py-2`}
      />
      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={0}
        enableDynamicSizing
        backdropComponent={renderBackdrop}>
        {data => (
          <BottomSheetView>
            <RestoreProposalBottomSheetModal data={data} />
          </BottomSheetView>
        )}
      </BottomSheetModal>
    </View>
  );
};

export default Header;
