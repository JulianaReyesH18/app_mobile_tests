import PrimaryButton, {ButtonType} from '@app/common/components/PrimaryButton';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {StackNavigation} from '@app/common/navigation/types';
import {useBottomSheetModal} from '@gorhom/bottom-sheet';
import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Divider, Icon} from 'react-native-paper';
import tw from 'styles';
import {useProposalsStore} from '../stores/proposalStore';
import OrbidiText from '@app/common/components/OrbidiText';
import ChangesIcon from '@app/common/components/icons/ChangesIcon';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import useProposalFeedbackInfo from '@app/features/proposals/presentation/hooks/useProposalFeedbackInfo';
import useProposalMutations from '@app/features/proposals/presentation/hooks/useProposalMutations';
import {useLoadingStore} from '@app/common/stores/loadingStore';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {Skeleton} from '@rneui/themed';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import SafePressable from '@app/common/components/SafePressable';

type DiscardProposalBottomSheetModalProps = {
  data?: any;
  onClose?: () => void;
};

const REQUEST_REVIEW_URL = 'https://growth97.typeform.com/to/BT6twQBG';

const DiscardProposalBottomSheetModal = ({
  data,
  onClose,
}: DiscardProposalBottomSheetModalProps) => {
  const {trackEvent} = useEventTrack();
  useTrackPageView('requestChangesBottomSheet.screenView');

  const {selectedAccount} = useAccountStore();
  const {t} = useTranslation();
  const {setCurrentProposal} = useProposalsStore();
  const {navigate} = useNavigation<StackNavigation>();
  const {dismiss} = useBottomSheetModal();
  const proposal = data?.data;
  const {approveProposalMutation} = useProposalMutations();
  const {
    done,
    limit,
    hasAvailableFeedback,
    isLoading: isLoadingFeedback,
  } = useProposalFeedbackInfo({
    proposalId: proposal.uuid,
  });
  const {setLoading} = useLoadingStore();

  const handleRequestChangesPress = () => {
    trackEvent('requestChangesBottomSheet.confirmationButtonClicked');
    setCurrentProposal(proposal);
    navigate(ScreenRouteConstants.EditProposalScreen);
    dismiss();
  };

  const handleApproveProposal = async () => {
    setLoading(true, t('common.loading'));
    dismiss();
    await approveProposalMutation.mutateAsync({proposalId: proposal.uuid});

    setLoading(false, undefined);
  };

  const handleRequestReview = () => {
    dismiss();
    navigate(ScreenRouteConstants.WebViewScreen, {
      uri: `${REQUEST_REVIEW_URL}?business_name=${selectedAccount?.businessName}&proposal_id=${proposal.uuid}`,
      title: t('proposals.changeProposal.requestReview'),
    });
  };

  const handleClose = () => {
    trackEvent('common.modalCancelActionClicked');
    onClose?.();
  };

  const isLoading = isLoadingFeedback || !proposal;

  return (
    <>
      <View style={tw`flex flex-row items-center justify-between py-6 px-8`}>
        <Icon source={ChangesIcon} size={24} color="black" />
        <OrbidiText
          text={`${t('proposals.changeProposal.requestChanges')}`}
          style={tw`text-5 font-geistMedium text-textPrimary leading-8 mr-auto ml-3`}
        />
        <SafePressable
          style={tw`justify-center items-center`}
          onPress={handleClose}>
          <CloseIcon fill={tw.color('black')} width={24} height={24} />
        </SafePressable>
      </View>
      <Divider />
      <View style={tw`px-6 pt-4 pb-9`}>
        {isLoading ? (
          <View style={tw`flex gap-2`}>
            <Skeleton style={tw`h-4 rounded-md w-2/3`} />
            <Skeleton style={tw`h-4 rounded-md`} />
            <Skeleton style={tw`h-4 rounded-md mb-6`} />
            <Skeleton style={tw`h-12 rounded-md`} />
            <Skeleton style={tw`h-12 rounded-md`} />
          </View>
        ) : (
          <>
            <OrbidiText
              text={`${
                hasAvailableFeedback
                  ? t('proposals.changeProposal.confirmRequestChanges', {
                      requested: done,
                      total: limit,
                    })
                  : t('proposals.changeProposal.outOfFeedbacks')
              }`}
              style={tw`text-textSoft px-1 text-3.5 leading-5 mb-6.5`}
            />
            <PrimaryButton
              text={`${t(
                hasAvailableFeedback
                  ? 'proposals.changeProposal.requestChanges'
                  : 'proposals.changeProposal.approveProposal',
              )}`}
              type={
                hasAvailableFeedback ? ButtonType.DANGER : ButtonType.PRIMARY
              }
              onPress={
                hasAvailableFeedback
                  ? handleRequestChangesPress
                  : handleApproveProposal
              }
              containerStyle={tw`mb-3`}
            />
            <PrimaryButton
              text={`${t(
                hasAvailableFeedback
                  ? 'common.cancel'
                  : 'proposals.changeProposal.requestReview',
              )}`}
              isSecondary={true}
              onPress={() =>
                hasAvailableFeedback ? handleClose() : handleRequestReview()
              }
            />
          </>
        )}
      </View>
    </>
  );
};

export default DiscardProposalBottomSheetModal;
