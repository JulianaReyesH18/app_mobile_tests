import {useNavigation} from '@react-navigation/native';
import {useQueryClient} from '@tanstack/react-query';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import tw from 'styles';
import {useBottomSheetModal} from '@gorhom/bottom-sheet';
import {View} from 'react-native';

import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {StackNavigation} from '@app/common/navigation/types';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {useActionsStore} from '@app/features/actions/presentation/stores/actionsStore';
import useProposalMutations from '@app/features/proposals/presentation/hooks/useProposalMutations';

type EnabledRestoreButtomSheetBodyProps = {
  data?: any;
};

const EnabledRestoreButtomSheetBody = ({
  data,
}: EnabledRestoreButtomSheetBodyProps) => {
  const {trackEvent} = useEventTrack();

  const {t} = useTranslation();

  const {selectedAccountUuid} = useAccountStore();
  const {currentFilter} = useActionsStore();
  const {revertProposalMutation} = useProposalMutations();
  const queryClient = useQueryClient();
  const {showAlert} = userGlobalAlertStore();
  const {dismiss} = useBottomSheetModal();
  const navigation = useNavigation<StackNavigation>();

  const [isLoading, setIsLoading] = useState(false);

  const proposal = data?.data;

  const handleRestoreProposal = () => {
    setIsLoading(true);
    trackEvent('latestActions.restoreProposalButtonClicked');

    revertProposalMutation.mutate(
      {
        proposalUuid: proposal.uuid,
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({queryKey: ['proposals', 'all']});
          queryClient.invalidateQueries({
            queryKey: [
              'lastActions',
              'all',
              selectedAccountUuid,
              currentFilter,
            ],
          });

          showAlert({
            message: t('proposals.changeProposal.restoreProposalSuccess'),
            type: 'success',
          });
          dismiss();
          navigation.goBack();
          setIsLoading(false);
        },
        onError: _d => {
          showAlert({
            message: t('proposals.changeProposal.restoreProposalError'),
            type: 'error',
          });
          setIsLoading(false);
        },
      },
    );
  };

  return (
    <>
      <OrbidiText
        text={`${t('proposals.changeProposal.restoreProposalDescription')}`}
        style={tw`text-textSoft mb-4`}
      />
      <PrimaryButton
        text={`${t('proposals.changeProposal.yesRestore')}`}
        onPress={handleRestoreProposal}
        disabled={isLoading}
        loading={isLoading}
      />
      <View style={tw`mt-3`}>
        <PrimaryButton
          text={`${t('common.cancel')}`}
          onPress={() => dismiss()}
          isSecondary={true}
          buttonStyle={tw`border-2`}
        />
      </View>
    </>
  );
};

export default EnabledRestoreButtomSheetBody;
