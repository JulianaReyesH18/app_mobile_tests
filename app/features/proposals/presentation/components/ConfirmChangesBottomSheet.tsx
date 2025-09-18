import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import ChangesIcon from '@app/common/components/icons/ChangesIcon';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import ProposalScreenRouteConstants, {
  ProposalStackNavigation,
} from '@app/common/navigation/proposal_stack_navigator/types';
import {StackNavigation} from '@app/common/navigation/types';
import useProposalFeedbackInfo from '@app/features/proposals/presentation/hooks/useProposalFeedbackInfo';
import {useProposalsStore} from '@app/features/proposals/presentation/stores/proposalStore';
import {useUserStore} from '@app/features/users/presentation/stores/userStore';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import {useCallback, useState} from 'react';
import {Trans} from 'react-i18next';
import {View} from 'react-native';
import {Icon, Divider} from 'react-native-paper';
import tw from 'styles';

interface ConfirmChangesBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheetModal>;
  onConfirm: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export default function ConfirmChangesBottomSheet({
  bottomSheetRef,
  onConfirm,
  disabled,
  isLoading = false,
}: Readonly<ConfirmChangesBottomSheetProps>) {
  const {currentProposal} = useProposalsStore();
  const {hasUsedFeedback} = useProposalFeedbackInfo({
    proposalId: currentProposal?.uuid,
  });
  const [navigatedToChangeHistory, setNavigatedToChangeHistory] =
    useState(false);

  const {user} = useUserStore();
  const {navigate} = useNavigation<ProposalStackNavigation & StackNavigation>();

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

  const handleNavigateToChangesHistory = () => {
    navigate(ScreenRouteConstants.ViewProposal, {
      screen: ProposalScreenRouteConstants.ConversationScreen,
      params: {proposalId: currentProposal?.uuid},
    });
    bottomSheetRef.current?.close();
    setNavigatedToChangeHistory(true);
  };

  useFocusEffect(() => {
    if (navigatedToChangeHistory) {
      bottomSheetRef.current?.present();
      setNavigatedToChangeHistory(false);
    }
  });

  const handleCloseBottomSheet = () => {
    bottomSheetRef.current?.close();
  };

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      index={0}
      enableDynamicSizing
      enableDismissOnClose={true}
      backdropComponent={renderBackdrop}
      handleComponent={null}>
      {_data => (
        <BottomSheetView>
          <>
            <View
              style={tw`flex flex-row items-center justify-between py-6 px-8 `}>
              <Icon source={ChangesIcon} size={24} color="black" />
              <OrbidiText
                text={`${t(
                  'proposals.changeProposal.confirmRequestChangesTitle',
                )}`}
                style={tw`text-5 font-geistMedium text-textPrimary leading-8`}
              />
              <CloseIcon
                fill={tw.color('black')}
                width={24}
                height={24}
                onPress={handleCloseBottomSheet}
              />
            </View>
            <Divider />
            <View style={tw`px-6 pt-4 pb-9`}>
              <OrbidiText
                style={tw`text-textSoft px-1 text-3.5 leading-5 mb-6.5 text-justify`}>
                <Trans
                  i18nKey={'proposals.changeProposal.confirmChangesWarning'}
                  values={{owner: user?.firstName}}>
                  <></>
                  <OrbidiText style={tw`font-geistBold`}>
                    {user?.firstName}
                  </OrbidiText>
                  <></>
                </Trans>
              </OrbidiText>
              <PrimaryButton
                loading={isLoading}
                text={`${t('common.confirm')}`}
                onPress={() => onConfirm()}
                containerStyle={tw`mb-3`}
                disabled={disabled}
              />
              {hasUsedFeedback && (
                <PrimaryButton
                  text={`${t('proposals.changeProposal.seeChangeHistory')}`}
                  isSecondary={true}
                  onPress={handleNavigateToChangesHistory}
                />
              )}
            </View>
          </>
        </BottomSheetView>
      )}
    </BottomSheetModal>
  );
}
