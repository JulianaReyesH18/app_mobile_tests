import {
  ProposalState,
  ProposalType,
} from '@app/features/proposals/domain/entities/Proposal';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetBackdrop,
} from '@gorhom/bottom-sheet';

import React, {useCallback, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';
import RestoreProposalBottomSheetModal from './RestoreProposalBottomSheetModal/RestoreProposalBottomSheetModal';
import OrbidiText from '@app/common/components/OrbidiText';
import ProposalActionButton from '@app/common/components/ProposalActionButton';
import {TEST_IDS} from '@app/common/constants/testIds';

const StatusButton = () => {
  const {t} = useTranslation();
  const {currentProposal} = useProposalsStore();
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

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

  let statusText = '';
  let statusTextColor = '';
  let statusBgColor = '';
  let statusBorderColor = '';
  let status = currentProposal?.task_state;

  switch (status) {
    case ProposalState.TASK_APPROVED:
      statusText = t('proposals.status.approved');
      statusTextColor = 'tagGreenText';
      statusBgColor = 'tagGreenBg';
      statusBorderColor = 'tagGreenBorder';
      break;
    case ProposalState.TASK_DISCARDED:
      statusText = t('proposals.status.discarded');
      statusTextColor = 'tagRedText';
      statusBgColor = 'tagRedBg';
      statusBorderColor = 'tagRedBorder';
      break;
    case ProposalState.TASK_PENDING_TO_REVIEW:
      statusText = t('proposals.status.pendingToApplyChanges');
      statusTextColor = 'tagOrangeText';
      statusBgColor = 'tagOrangeBg';
      statusBorderColor = 'tagOrangeBorder';
      break;
    case ProposalState.TASK_IN_PROGRESS:
    case ProposalState.TASK_PENDING_TO_APPLY_CHANGES:
      statusText = t('proposals.status.inProgress');
      statusTextColor = 'tagOrangeText';
      statusBgColor = 'tagOrangeBg';
      statusBorderColor = 'tagOrangeBorder';
      break;
    default:
      statusText = '';
      statusTextColor = '';
      statusBgColor = '';
      statusBorderColor = '';
      break;
  }

  if (!statusText) {
    return null;
  }

  const isInfoProposal = currentProposal?.type === ProposalType.INFO;

  return (
    <View style={tw`px-6`}>
      <ProposalActionButton
        testID={TEST_IDS.PROPOSAL_STATUS_BUTTON}
        showTrailingIcon={false}
        onClick={() => {
          if (isInfoProposal) {
            return;
          }

          if (
            status === ProposalState.TASK_DISCARDED ||
            status === ProposalState.TASK_APPROVED
          ) {
            bottomSheetModalRef.current?.present(currentProposal);
          }
        }}
        actionTitle={t('proposals.actions.statusTitle')}
        child={
          <View style={tw`flex-row justify-end`}>
            <View
              style={tw`bg-${statusBgColor} px-4px py-2px rounded-2 border border-${statusBorderColor}`}>
              <OrbidiText
                text={statusText}
                style={tw`text-${statusTextColor} font-500`}
              />
            </View>
          </View>
        }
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

export default StatusButton;
