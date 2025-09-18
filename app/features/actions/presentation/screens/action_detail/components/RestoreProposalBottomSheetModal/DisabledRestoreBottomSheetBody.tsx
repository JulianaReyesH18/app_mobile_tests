import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {ProposalState} from '@app/features/proposals/domain/entities/Proposal';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useBottomSheetModal} from '@gorhom/bottom-sheet';
import React from 'react';
import {Trans, useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';

const DisabledRestoreButtomSheetBody = () => {
  const {t} = useTranslation();
  const {dismiss} = useBottomSheetModal();
  const {currentProposal} = useProposalsStore();
  if (currentProposal?.task_state === ProposalState.TASK_PENDING_TO_DEPLOY) {
    return (
      <>
        <OrbidiText
          text={`${t(
            'proposals.changeProposal.disabledRestoreInQueueProposal',
          )}`}
          style={tw`text-textSoft text-sm mb-4`}
        />
        <View style={tw`mt-3 mb-10`}>
          <PrimaryButton
            text={`${t('common.agree')}`}
            onPress={() => dismiss()}
            isSecondary={true}
            buttonStyle={tw`border`}
          />
        </View>
      </>
    );
  }

  return (
    <>
      <View style={tw`mt-0`}>
        <OrbidiText style={tw`text-textSoft text-sm`}>
          <Trans
            i18nKey="proposals.changeProposal.disabledRestorePublishedProposal"
            shouldUnescape={true}
          />
        </OrbidiText>
        <View style={tw`mt-8 mb-10`}>
          <PrimaryButton
            text={`${t('common.iLoveIt')}`}
            onPress={() => dismiss()}
            isSecondary={false}
            buttonStyle={tw`border`}
          />
        </View>
      </View>
    </>
  );
};

export default DisabledRestoreButtomSheetBody;
