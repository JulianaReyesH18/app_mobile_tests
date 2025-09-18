import SendChangesIcon from '@app/common/components/icons/SendChangesIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {StackNavigation} from '@app/common/navigation/types';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {useNavigation} from '@react-navigation/native';
import React, {useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';
import useProposalMutations from '../../hooks/useProposalMutations';
import {useProposalsStore} from '../../stores/proposalStore';
import {useReelProposalStore} from '../../stores/reelProposalStore';
import ConfirmChangesBottomSheet from '../ConfirmChangesBottomSheet';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {useEventTrack} from '@app/common/hooks/useEventTrack';

const SendReelChangeRequestButton = () => {
  const {trackEvent} = useEventTrack();

  const {t} = useTranslation();
  const {currentProposal} = useProposalsStore();
  const {requestChangeProposalMutation} = useProposalMutations();
  const {showAlert} = userGlobalAlertStore();
  const {navigate} = useNavigation<StackNavigation>();
  const {markers, clearMarkers} = useReelProposalStore();
  const confirmChangesSheetRef = useRef<BottomSheetModal>(null);

  const handleSendChangeRequest = () => {
    trackEvent('requestChanges.sendFeedbackButtonClicked');
    const bodyArray = markers.map(marker => ({
      start_second: marker.start_second,
      end_second: marker.end_second,
      content: marker.content,
    }));

    requestChangeProposalMutation.mutate(
      {
        proposalUuid: currentProposal?.uuid || '',
        additionalContent: {content: bodyArray, type: 'json'},
      },
      {
        onSuccess: result => {
          if (result.error) {
            showAlert({
              message: t(
                'proposals.changeProposal.errorRequestNotificationTitle',
              ),
              type: 'error',
            });
            return;
          }
          showAlert({
            message: t(
              'proposals.changeProposal.successRequestNotificationTitle',
            ),
            type: 'warning',
          });
          clearMarkers();
          navigate(ScreenRouteConstants.AllProposalsScreen);
        },
        onError: _error => {
          console.log('error', _error);

          showAlert({
            message: t(
              'proposals.changeProposal.errorRequestNotificationTitle',
            ),
            type: 'error',
          });
        },
      },
    );
  };

  return (
    <View style={tw`w-full bg-white pt-3 pb-4 py-2 px-4`}>
      <PrimaryButton
        onPress={() => {
          confirmChangesSheetRef.current?.present();
        }}
        containerStyle={tw`rounded-full py-1`}
        buttonStyle={tw`rounded-full`}
        child={
          <View style={tw`flex-row items-center justify-center`}>
            <SendChangesIcon />
            <OrbidiText
              text={t('proposals.changeProposal.sendRequestButton')}
              style={tw`ml-2 text-white text-center font-geistMedium text-4.5`}
            />
          </View>
        }
      />
      <ConfirmChangesBottomSheet
        bottomSheetRef={confirmChangesSheetRef}
        onConfirm={handleSendChangeRequest}
        disabled={requestChangeProposalMutation.isPending}
      />
    </View>
  );
};

export default SendReelChangeRequestButton;
