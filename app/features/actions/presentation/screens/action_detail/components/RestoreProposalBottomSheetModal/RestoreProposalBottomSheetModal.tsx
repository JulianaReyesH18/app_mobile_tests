import OrbidiText from '@app/common/components/OrbidiText';
import RefreshIcon from '@app/common/components/icons/RefreshIcon';
import {ProposalState} from '@app/features/proposals/domain/entities/Proposal';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useBottomSheetModal} from '@gorhom/bottom-sheet';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Divider, IconButton} from 'react-native-paper';
import tw from 'styles';
import EnabledRestoreButtomSheetBody from './EnabledRestoreBottomSheetBody';
import DisabledRestoreButtomSheetBody from './DisabledRestoreBottomSheetBody';

type RestoreProposalBottomSheetModalProps = {
  data?: any;
};

const RestoreProposalBottomSheetModal = ({
  data,
}: RestoreProposalBottomSheetModalProps) => {
  const {t} = useTranslation();
  const {currentProposal} = useProposalsStore();
  const {dismiss} = useBottomSheetModal();
  const iconColor = tw.color('titlePrimary');
  const proposal = data?.data;

  const cannotRestoreProposal =
    currentProposal?.task_state === ProposalState.TASK_PENDING_TO_DEPLOY ||
    currentProposal?.task_state === ProposalState.TASK_DEPLOYED;

  if (!proposal) {
    return null;
  }

  return (
    <View style={tw`px-4 pb-4`}>
      <View style={tw`flex-row items-center`}>
        <View style={tw`ml-4`} />
        <RefreshIcon color={iconColor} />
        <OrbidiText
          text={`${t('proposals.changeProposal.restoreProposal')}`}
          style={tw`text-20px font-500 text-textPrimary  ml-4`}
        />
        <View style={tw`flex-1`} />
        <IconButton
          icon="close"
          onPress={() => {
            dismiss();
          }}
        />
      </View>
      <Divider style={tw`my-4`} />
      {cannotRestoreProposal ? (
        <DisabledRestoreButtomSheetBody />
      ) : (
        <EnabledRestoreButtomSheetBody data={data} />
      )}
    </View>
  );
};

export default RestoreProposalBottomSheetModal;
